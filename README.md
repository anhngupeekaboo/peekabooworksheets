# peekabooworksheets

## Tra từ bấm đúp (double-tap dictionary)

Every page loads `lookup/lookup.js`: double-click (computer) or double-tap
(phone/tablet) an English word to see its Vietnamese meaning and a 🔊 button
that reads it aloud. Buttons, links, inputs and anything clickable are left
alone, so exercises work as before.

- **New pages:** run `python3 tools/add_lookup.py` once after adding them (it
  only touches pages that don't have the dictionary yet).
- **Lesson meanings:** if a page defines `window.VI_DICT = {word: "nghĩa"}` or
  `window.VOCAB` (rows `[word, pos, ipa, definition, vietnamese, example]`),
  those meanings are shown first as "Nghĩa trong bài".
- **Common meanings:** edit `tools/dict-src/core.txt` (`word|nghĩa`), then
  rebuild the data with `python3 tools/build_dict.py dictionary_en_vi.db lookup/d`
  (database from skypediacode/english-vietnamese-dictionary, CC BY-SA 4.0;
  see `lookup/LICENSE.md`).
