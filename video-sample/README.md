# Digital Ashiq sample videos

Animated 9:16 sample video that Ashiq watches before shooting the real one.

- `s/segs.py`: script (scene, caption, spoken text, voice, pause). Change this for a new topic.
- `s/scene.js`: studio, visuals for each scene, gestures. Scene names must match `segs.py`.
- `s/char.js`: characters: `host` (Digital Ashiq), `ASHIQ` (student), `BOSS`.
- `s/audio.py`: voice (Kokoro `hm_omega`), lip-sync data, music and effects.
- `s/index.py`, `s/shot.js`: build the page and capture frames.

Run from a work folder that contains `s/`, plus:
- `m/`: `kokoro-v1.0.onnx` and `voices-v1.0.bin` from the thewh1teagle/kokoro-onnx GitHub release `model-files-v1.0`
- `f/`: unpacked npm package `@fontsource/poppins` (`f/<name containing poppins>/package/files`)
- empty folders `r/fr` and `p`, and `pip install kokoro-onnx soundfile`

Order: `python s/audio.py`, `python s/index.py`, `node s/shot.js r 0 <frames>` (duration x 30),
then ffmpeg joins `r/fr/%05d.jpg` at 30 fps with `r/mix.wav`.

## Editing real footage (`e/`)

Put the phone clip at `e/in.mp4` (never commit footage) and `rvm_resnet50_fp32.onnx` from the PeterL1n/RobustVideoMatting release v1.0.0 at `m/rvm.onnx`.
`e/matte.py` cuts out the background, `e/edit.py` holds the cut list and sound, `e/scene2.js` the studio and visuals.
Order: `matte.py`, `edit.py`, `index2.py`, `shot2.js r 0 <frames>`, then ffmpeg with `e/fr/%05d.jpg` and `e/mix.wav`. Also needs `a/00_bm_george.wav` (the interviewer line).
