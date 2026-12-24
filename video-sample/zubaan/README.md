# "English: zaroorat ya ghulami" sample

Uses `../s/char.js` and `../s/scene.js` plus:
- `d.py`: caption text and times, scene times, lip-sync data, music. Point it at the voice file.
- `world.js`: 3D scenes (three.js). `over.js`: titles, presenter scenes, gestures.
- `shot.js`: captures frames (`node shot.js r 0 1968`), served from a `w/` folder next to it.

`w/` also needs, from npm: three (`three.module.js` saved as `three.module.min.js`, `three.core.js`),
three-globe example images (`earth-blue-marble.jpg`, `earth-night.jpg`), and the Poppins, Amiri,
Bebas Neue and Noto Sans Syriac woff2 files from @fontsource; and `course/assets/logo.webp`.
The voice file and the finished video are not stored here because this repository is public.
