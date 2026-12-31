# Learning Intelligence — v0.4.0

## Implemented

- Raw Interaction Ledger: legacy event schema accepted; new events carry schemaVersion 2. Alphabet and vowel selections are explicit actions. Playback requests, starts, completions, unavailable, and errors are separate.
- Learning Memory: pure projection of requested support per occurrence, lexical IDs, verse diversity, letters in explored forms, explicitly selected letters and vowel signs, requested roots and morphology codes. No mastery inference.
- Learner Model: observable evidence summary on Garden. The counts describe distinct occurrences, not proficiency, memory retention, or weaknesses.
- Conservative presentation policy: default OFF, opt-in preference saved locally. A suggestion can be displayed only in Garden with a valid saved ledger, after the latest explicitly completed reading session with at least two distinct explored occurrences and at least one request for reading or deeper assistance. Candidate must be a different verse with the same source lexical ID, not already explored or manually visited. The closest verse is preferred; the source text stays in original order.
- Natural Re-encounter: the learner may dismiss or voluntarily navigate to the related word without revealing extra layers. At most one offer per completed session. The shown event includes source revision, source ID, target ID, session, reason and evidence limitation; dismissal/open are separately recorded. A failed persistence check suspends suggestions. A previously shown offer is not offered again automatically after reload.
- Source: fixed Genesis 1 OSHB revision db6c5c9b46b8f39346f10915ddb1a70dcd429901. Existing content and IDs are unchanged.

## Not yet implemented

Full 50-floor engine, durable separate derived snapshots, IndexedDB transactions and truly atomic multi-tab writes, import/recovery, adaptive presentation beyond this optional same-lexical-ID suggestion, inferred retention, root-family and syntactic re-encounter suggestions, offline PWA, independent scholarly review and iPad audio validation. The localStorage stale-tab check is best effort, not transactional. No accounts, cloud data transmission, paid APIs, or learning-effect claims.

## Verification

`node tests/reader.test.cjs` exercises all reader regressions plus the new evidence model, explicit opt-in, low-evidence freeze, schema validation, stale-tab and write-failure freeze, one offer per completed session, dismissal, and text-only navigation. `python3 tests/source_integrity.py` checks the exact embedded source tokens and edition notes.
