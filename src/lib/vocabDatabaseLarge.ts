// OCR GCSE & B1 German Vocabulary Database loaded from JSON.
// Allows users to easily modify and add vocabulary in standard JSON format in vocab.json.

import vocabData from './vocab.json';

export interface VocabItem {
  word: string;
  english: string;
  urdu: string;
  type: string;
  sentence: string;
  image?: string;
}

export const VOCAB_BASE = vocabData as unknown as Record<string, [string, string, string, string, string?]>;

export const getFullVocabList = (): VocabItem[] => {
  const list: VocabItem[] = [];
  
  Object.entries(VOCAB_BASE).forEach(([word, val]) => {
    list.push({
      word,
      english: val[0],
      urdu: val[1],
      type: val[2],
      sentence: val[3],
      image: val[4] || "",
    });
  });

  // Alphabetical sort based on clean German word root (ignoring prefixes)
  return list.sort((a, b) => {
    const wordA = a.word.replace(/^(der|die|das)\s+/i, "").toLowerCase();
    const wordB = b.word.replace(/^(der|die|das)\s+/i, "").toLowerCase();
    return wordA.localeCompare(wordB);
  });
};
