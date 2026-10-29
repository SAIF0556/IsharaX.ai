import { NitroModules } from 'react-native-nitro-modules';
import type { TextRecognizer, TextRecognizerFactory } from './specs/TextRecognizer.nitro';

export type { OcrRect, OcrResult, OcrWord, TextRecognizer } from './specs/TextRecognizer.nitro';

let factory: TextRecognizerFactory | undefined;

function getFactory(): TextRecognizerFactory {
  factory ??= NitroModules.createHybridObject<TextRecognizerFactory>('TextRecognizerFactory');
  return factory;
}

/** Creates a recogniser that holds one ML Kit client. Dispose it when the scanner unmounts. */
export function createLatinRecognizer(): TextRecognizer {
  return getFactory().createLatinRecognizer();
}

/** Recogniser for Devanagari (Hindi) print. Use one script's recogniser at a time on low-end phones. */
export function createDevanagariRecognizer(): TextRecognizer {
  return getFactory().createDevanagariRecognizer();
}
