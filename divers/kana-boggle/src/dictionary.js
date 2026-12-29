/*
 * Runtime adapter for the compiled JMdict-B JSON.
 * This module deliberately knows nothing about XML or JMdict internals.
 */
class Dictionary {
  constructor() {
    this.byReading = new Map();
    this.loaded = false;
    this.metadata = null;
    this.trie = {};
    this.readingList = [];
  }

  async load() {
    if (this.loaded) return;
    const url = new URL("../data/dictionary.json", import.meta.url);
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Impossible de charger le dictionnaire (${response.status}). Lancez d'abord le script de compilation.`);
    }
    const payload = await response.json();
    if (payload.schemaVersion !== 1 || !Array.isArray(payload.entries)) {
      throw new Error("Format de dictionnaire non reconnu.");
    }
    this.metadata = { source: payload.source, sourceCreated: payload.sourceCreated, stats: payload.stats };
    for (const entry of payload.entries) {
      this.byReading.set(entry.reading, {
        reading: entry.reading,
        forms: entry.forms ?? [entry.reading],
        kanji: entry.kanji ?? [],
        partOfSpeech: entry.pos ?? []
      });
      this.readingList.push(entry.reading);
      let node = this.trie;
      for (const char of [...entry.reading]) node = node[char] ??= {};
      node.$ = entry.reading;
    }
    this.loaded = true;
  }

  has(reading) { return this.byReading.has(reading); }
  get(reading) { return this.byReading.get(reading) ?? null; }
  readings() { return this.readingList; }
  randomReading() { return this.readingList[Math.floor(Math.random() * this.readingList.length)]; }
  entries() { return [...this.byReading.values()]; }
}

export const dictionary = new Dictionary();
