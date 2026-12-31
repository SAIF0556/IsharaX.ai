/**
 * The real `Generate` over Google's `@google/genai` SDK. Only server.ts imports this, so tests never load the SDK.
 * The SDK's own retries are off: the router decides what to do after a failure (rest the model, try the next).
 */
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import type { Generate } from './geminiFallback.ts';

export function createSdkGenerate(apiKey: string, options: { timeoutMs?: number } = {}): Generate {
  const ai = new GoogleGenAI({ apiKey, httpOptions: { timeout: options.timeoutMs ?? 20_000, retryOptions: { attempts: 1 } } });
  return async req => {
    const response = await ai.models.generateContent({
      model: req.model,
      contents: req.prompt,
      config: {
        systemInstruction: req.system,
        maxOutputTokens: req.maxOutputTokens,
        responseMimeType: 'application/json',
        ...(req.responseSchema === undefined ? {} : { responseJsonSchema: req.responseSchema }),
        ...(req.thinkingLevel ? { thinkingConfig: { thinkingLevel: ThinkingLevel[req.thinkingLevel] } } : {}),
      },
    });
    const text = response.text;
    if (!text) {
      throw new Error('The model sent an empty answer');
    }
    return text;
  };
}
