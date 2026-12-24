# "English: zaroorat ya ghulami" sample

Contains:
- `char.js`: characters (from `../s`, with an arm fix).
- `scene.js`: studio helpers, changed so lip-sync and captions follow the new voice.
- `d.py`: caption text and times, scene times, lip-sync data, music. Point it at the voice file. `E` lists the parts of the recording to keep;
  scenes stay written in the first voice's times and are mapped to the new one.
- `world.js`: 3D scenes (three.js). `over.js`: titles, presenter scenes, gestures.
- `shot.js`: captures frames (`node shot.js r 0 2205`), served from a `w2/` folder next to it.

`w2/` also needs, from npm: three (`three.module.js` saved as `three.module.min.js`, `three.core.js`),
three-globe example images (`earth-blue-marble.jpg`, `earth-night.jpg`), and the Poppins, Amiri,
Bebas Neue and Noto Sans Syriac woff2 files from @fontsource; and `course/assets/logo.webp`.
The voice file and the finished video are not stored here because this repository is public.
