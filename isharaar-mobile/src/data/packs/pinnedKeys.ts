import type { PinnedKey } from '@/data/packs/verify';

/**
 * Ed25519 public keys the app trusts for content packs: at most two, so a key can be rotated
 * by shipping an app that pins the new key next to the old one.
 *
 * Empty until operations generates the production signing key (the KMS signer is not built
 * yet). With no keys pinned, every pack is refused: the app fails closed.
 */
export const PINNED_PACK_KEYS: readonly PinnedKey[] = [];
