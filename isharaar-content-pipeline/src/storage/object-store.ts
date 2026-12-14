import { createReadStream, createWriteStream } from 'node:fs';
import { copyFile, mkdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import {
  GetObjectCommand,
  HeadObjectCommand,
  NotFound,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { requireSetting, type Env } from '../config/env.ts';
import { sha256File } from './hash.ts';

export interface PutOptions {
  contentType: string;
  cacheControl?: string;
  /** Refuse to overwrite an existing object (published pack versions, content-addressed media). */
  noOverwrite?: boolean;
  /** SHA-256 hex digest persisted in object metadata so re-runs can verify content identity. */
  sha256?: string;
}

export interface ObjectHead {
  bytes: number;
  sha256?: string;
}

export interface ObjectStore {
  readonly description: string;
  head(key: string): Promise<ObjectHead | null>;
  getToFile(key: string, file: string): Promise<void>;
  putFile(key: string, file: string, options: PutOptions): Promise<void>;
}

/** The three content-plane buckets (see isharaar-infra modules/content-storage). */
export interface ContentStores {
  masters: ObjectStore;
  derived: ObjectStore;
  packs: ObjectStore;
}

export class ObjectExistsError extends Error {
  constructor(key: string) {
    super(`Object ${key} already exists and must not be overwritten`);
    this.name = 'ObjectExistsError';
  }
}

const SAFE_KEY = /^(?!\/)(?!.*(?:^|\/)\.\.?(?:\/|$))[A-Za-z0-9._\-/]{1,512}$/;

export function assertSafeKey(key: string): void {
  if (!SAFE_KEY.test(key)) throw new Error(`Unsafe object key "${key}"`);
}

export class LocalObjectStore implements ObjectStore {
  readonly description: string;
  readonly #root: string;

  constructor(root: string) {
    this.#root = path.resolve(root);
    this.description = `local:${this.#root}`;
  }

  #resolve(key: string): string {
    assertSafeKey(key);
    return path.join(this.#root, key);
  }

  async head(key: string): Promise<ObjectHead | null> {
    try {
      const target = this.#resolve(key);
      const s = await stat(target);
      const { sha256 } = await sha256File(target);
      return { bytes: s.size, sha256 };
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') return null;
      throw error;
    }
  }

  async getToFile(key: string, file: string): Promise<void> {
    await mkdir(path.dirname(file), { recursive: true });
    await copyFile(this.#resolve(key), file);
  }

  async putFile(key: string, file: string, options: PutOptions): Promise<void> {
    const target = this.#resolve(key);
    if (options.noOverwrite && (await this.head(key))) throw new ObjectExistsError(key);
    await mkdir(path.dirname(target), { recursive: true });
    await copyFile(file, target);
  }
}

export class S3ObjectStore implements ObjectStore {
  readonly description: string;
  readonly #client: S3Client;
  readonly #bucket: string;

  constructor(client: S3Client, bucket: string) {
    this.#client = client;
    this.#bucket = bucket;
    this.description = `s3:${bucket}`;
  }

  async head(key: string): Promise<ObjectHead | null> {
    assertSafeKey(key);
    try {
      const out = await this.#client.send(new HeadObjectCommand({ Bucket: this.#bucket, Key: key }));
      const sha256 = out.Metadata?.sha256;
      return { bytes: out.ContentLength ?? 0, ...(sha256 ? { sha256 } : {}) };
    } catch (error) {
      if (error instanceof NotFound || (error as { name?: string }).name === 'NotFound') return null;
      throw error;
    }
  }

  async getToFile(key: string, file: string): Promise<void> {
    assertSafeKey(key);
    const out = await this.#client.send(new GetObjectCommand({ Bucket: this.#bucket, Key: key }));
    if (!(out.Body instanceof Readable)) throw new Error(`Unexpected body type for ${key}`);
    await mkdir(path.dirname(file), { recursive: true });
    await pipeline(out.Body, createWriteStream(file));
  }

  async putFile(key: string, file: string, options: PutOptions): Promise<void> {
    assertSafeKey(key);
    // Best-effort guard; the hard guarantee for published packs is the R2 bucket lock rule.
    if (options.noOverwrite && (await this.head(key))) throw new ObjectExistsError(key);
    const { size } = await stat(file);
    const sha256 = options.sha256 ?? (await sha256File(file)).sha256;
    await this.#client.send(
      new PutObjectCommand({
        Bucket: this.#bucket,
        Key: key,
        Body: createReadStream(file),
        ContentLength: size,
        ContentType: options.contentType,
        CacheControl: options.cacheControl,
        Metadata: { sha256 },
        ...(options.noOverwrite ? { IfNoneMatch: '*' } : {}),
      }),
    );
  }
}

export function storesFromEnv(env: Env): ContentStores {
  if (env.STORAGE_DRIVER === 'local') {
    const root = path.resolve(env.LOCAL_STORAGE_DIR);
    return {
      masters: new LocalObjectStore(path.join(root, 'masters')),
      derived: new LocalObjectStore(path.join(root, 'derived')),
      packs: new LocalObjectStore(path.join(root, 'packs')),
    };
  }
  const client = new S3Client({
    region: 'auto',
    endpoint: `https://${requireSetting(env, 'R2_ACCOUNT_ID')}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: requireSetting(env, 'R2_ACCESS_KEY_ID'),
      secretAccessKey: requireSetting(env, 'R2_SECRET_ACCESS_KEY'),
    },
  });
  return {
    masters: new S3ObjectStore(client, requireSetting(env, 'R2_BUCKET_MASTERS')),
    derived: new S3ObjectStore(client, requireSetting(env, 'R2_BUCKET_DERIVED')),
    packs: new S3ObjectStore(client, requireSetting(env, 'R2_BUCKET_PACKS')),
  };
}
