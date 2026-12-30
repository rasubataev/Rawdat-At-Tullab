# Arabic vowel-mark review

Scope: all 3,667 existing vocabulary/phrase card positions (3,303 Bayna Yadayk, 283 fiqh question cards and 81 conversational phrases). The original book arrays and their Arabic/Russian identifiers are unchanged. Display-only corrections are keyed to the exact original pair, so local storage records, quiz scores and SRS due dates stay compatible.

- 77 cards had no vowel marks at all; all now have vocalized display forms.
- 1,762 distinct pairs, or 1,778 card positions, received display corrections. Fiqh question/answer texts were not rewritten.
- Morphological candidates were produced with CAMeL Tools and the CALIMA-MSA-R13 database (https://camel-tools.readthedocs.io/en/stable/api/morphology/analyzer.html; GPL v2 data, https://github.com/CAMeL-Lab/camel-tools-data). The analyzer was used as a checker, not as the sole authority: 221 ambiguous card positions were reviewed, including lexical distinctions and sun-letter assimilation. Part-of-speech mismatch and added-shadda audits caught and corrected incorrect interpretations such as سَمِين.
- Difficult lexical forms were cross-checked against the Birzeit Qabas lexicon (https://sina.birzeit.edu/qabas/about), including مَصِيف, كَرَاهِيَة, فِيدْيُو, and lexicographic variants for loanwords. The distinction between noun and verb, singular/plural, and past/present was retained.
- Isolated lexical headwords do not acquire an arbitrary final syntactic case ending. Fixed expressions retain appropriate endings. Corrected spelling consists of vowel marks only, with the original letters preserved.
- Structural tests confirmed unchanged book data, unchanged card keys, zero wholly unvocalized card displays, no contradictory vowel marks on a letter, and correct data/asset loading. Expanded synonyms and antonyms are included and checked for missing marks; only five lexical relation values needed small corrections.
- This is a conservative multi-pass editorial and computational review, not a certification of perfect human Arabic proofreading. For a formal publication, a qualified Arabic teacher should review it, especially rare or loanword variants.

The rawdat.ru Instagram link and removal of the inactive project Telegram link are preserved. No paid language-model calls were made.


## Final case endings and verb pairs

- 2,267 source positions received added or revised final vowels in the final case pass; 2,665 unique Arabic/Russian display entries now differ from the original.
- Isolated nouns and adjectives are nominative dictionary forms where appropriate, including correct tanwin and diptotes; constructs and context-governed forms retain context-dependent endings. Two defective nouns use the standard indefinite nominative spelling without final ya (مُشْتَرٍ, ثَانٍ). The underlying original strings remain unchanged.
- 43 adjacent, manually reviewed past/imperfect pairs are consolidated by verified lemma and meaning. Separate unrelated forms are not combined. Original review histories are retained in verbPairLegacy; the canonical card retains the more conservative schedule and favorites. Existing combined pairs are unchanged.
- Offline assets and cache version updated. Node checks passed: 3,667 original positions, 3,624 after merge, 2,455 relation entries, migration idempotence, both single-card histories, two-card conservative merge, and original progress totals. Linguistic review is not an absolute guarantee; ambiguous forms should remain subject to teacher correction.
