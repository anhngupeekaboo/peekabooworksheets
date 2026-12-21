# Từ điển tra nhanh (lookup)

`lookup.js` adds the double-tap dictionary to every practice page.

The word data in `d/*.json` is derived from
[skypediacode/english-vietnamese-dictionary](https://github.com/skypediacode/english-vietnamese-dictionary)
(CC BY-SA 4.0), which builds on [minhqnd/dictionary](https://github.com/minhqnd/dictionary),
Wiktionary, vntk/dictionary and Hồ Ngọc Đức's Vietnamese Dictionary Project.

Changes: single words only, at most 3 senses per part of speech, definitions
shortened to 90 characters, split into files by the first two letters
(`tools/build_dict.py`). The data in `d/` is shared under the same licence,
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
