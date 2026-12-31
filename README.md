# Hebrew Reading Lab

Biblical Hebrew reading with progressive English-only assistance. Genesis 1:1–31 (434 source word occurrences). Version 0.5.0.

Open `index.html` in a browser. Alphabet cards show consonant sounds separately from names, with visible pointed-letter contrasts and vowel/reading-mark labels in a simplified modern Israeli convention. Device-local Hebrew speech voices are optional. Reading data stays in browser storage; there are no accounts or paid APIs. English teaching annotations are provisional and not independently scholarly reviewed.

## Attribution

Original work of the Open Scriptures Hebrew Bible available at https://github.com/openscriptures/morphhb. The Westminster Leningrad Codex text is public domain; OSHB lemma and morphology data are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Source revision: `db6c5c9b46b8f39346f10915ddb1a70dcd429901`, `wlc/Gen.xml`. Original source data is transformed for presentation; original English annotations have been added.

## Verification

Run `node tests/reader.test.cjs` for browser-independent regression tests. Run `python3 tests/source_integrity.py` to compare the embedded dataset with the chapter extract from the pinned OSHB revision. English renderings, learner transliteration, selected lexical senses and roots, and contextual notes are provisional teaching aids, not a critical edition. Source morphological codes are preserved; morphology labels follow OSHB's published code definitions. The app retains the existing local storage key and token IDs. No automatic proficiency judgment or text reordering is enabled. Optional related-passage suggestions are off by default; see [Learning Intelligence](docs/learning-intelligence.md).

## Connections

Explore source-backed letter, written-mark, lexical-ID, selected-root, morphological-code and verse-vocabulary relationships in the Connections tab. See [network design and limits](docs/knowledge-network.md).
