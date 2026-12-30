# Offline word relations (مرادف · مضاد)

The data maps the complete Arabic/Russian card pair to selected Modern Standard Arabic synonyms and antonyms. No language-model API call is made by this feature. Missing entries and empty relation sections are hidden; not all nouns, proper names, numbers or particles have a natural lexical antonym. The initial data contains 2,455 distinct Arabic/Russian pairs (2,498 card positions), including 809 with at least one antonym; the interface is available on cards with at least one relation out of 3,303 vocabulary cards.

The curated entries are original selection/normalization and draw in part on **Arabic WordNet (AWN v2)** via Open Multilingual WordNet, licensed [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). The lexical relation data in word-relations.js is shared under that license. 
- Black et al., *The Arabic WordNet Project*, LREC 2006. https://github.com/omwn/omw-data/tree/main/wns/arb
- Princeton WordNet 3.0, used to identify candidate antonyms. https://wordnet.princeton.edu/license-and-commercial-use
- Princeton Automated WordNet (PAWN), Khodak et al., 2017, used only for candidate sense matching. https://github.com/mkhodak/pawn

Machine-derived candidates were not accepted wholesale: the output is a expanded curated lexicon; some close equivalents are contextual rather than exact synonyms. An Arabic teacher's review is welcome. Cards, quiz results, progress and scheduling are unchanged.