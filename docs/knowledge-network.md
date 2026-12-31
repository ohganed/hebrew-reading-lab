# Knowledge Network — v0.5.0

Six source-backed indexes use the 434 unchanged word occurrences in Genesis 1.

| Relation | Evidence and limitation |
| --- | --- |
| Letter | Exact written Hebrew code point, including final forms as distinct. No pronunciation inference. |
| Vowel / reading mark | Explicit combining-mark code points in the pointed surface form, including both qamats signs. The vav-plus-middle-dot category is a written combination, not guaranteed shuruq. The general middle-dot category includes possible shuruq as well as dagesh. |
| Lexical ID | Last OSHB lemma segment as in the previous versions. Related forms may differ in meaning. |
| Selected root | Exact match on existing provisional teaching annotations only; incomplete coverage, no inferred roots or derivation claims. |
| Morphology | Exact source component code, with the existing decoder. Shared code does not imply shared syntactic role. |
| Verse vocabulary | Intersection of source lexical IDs; includes frequent function words and does not establish thematic, interpretive or theological relationships. |

The Connections tab uses canonical text order with 12 results per page. Alphabet and Word Explorer offer explicit shortcuts. Clicking a result opens the original word or verse in Reader. It does not reveal meanings automatically or change reading order.

Connection navigation is recorded in the existing local ledger as schemaVersion 2 network_occurrence_opened or network_verse_opened, validated against the actual source indexes. These visits are counted separately from word-assistance requests. Browsing the index is not tracked. Existing opt-in same-lexical-ID suggestions remain conservative and avoid already visited word connections.

No graph visualization, full syntactic analysis, semantic similarity engine, automatic root inference, new external service, or proficiency score is introduced. Existing source fidelity, data retention limits and v0.4 policy remain unchanged.

Verification: node tests/reader.test.cjs; python3 tests/source_integrity.py.
