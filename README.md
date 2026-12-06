# felixroebbecke-lgtm.github.io

Personal website of Felix Schulze-Röbbecke: https://felixroebbecke-lgtm.github.io/

Plain HTML and CSS, no build step. Whatever is pushed to `main` goes live after a minute or two.

## Change text

English text is in `index.html`, German text in `de/index.html`. Make every change in **both** files.
Each section starts with a comment such as `EXPERIENCE`.
To add a job or degree, copy a whole `<li>...</li>` block and edit it.

## Replace the temporary photos

Save the real photo over the temp file in `assets/images/`, **keeping the same file name**.
Both languages use the same photos. Then update the `alt="..."` text in `index.html` and `de/index.html`.

| File | Shows | Shape |
|---|---|---|
| `radar-frontend-ku-band.jpg` | Ku-band radar frontend | 16:9, about 1600 px wide |
| `rotary-joint.jpg` | Rotary joint with mode converter | 3:2 |
| `mmic-mounting-w-band.jpg` | W-band MMIC mounted on a PCB | 3:2 |
| `drone-radar-frontend-v-band.jpg` | V-band frontend for drone detection | 3:2 |
| `mimo-radar-test-pcb.jpg` | Test PCB for MIMO radar-on-chip | 3:2 |
| `direction-seeking-array.jpg` | Direction-seeking antenna array | 3:2 |
| `drone-antenna-test.jpg` | Still image for the drone test video | 3:2 |

Other shapes work too; the page crops them around the centre. Try to stay under 500 KB per photo.

## Add a video

Search for `VIDEO:` in `index.html` and `de/index.html`. The comment there has ready-made code for a YouTube video
or for a short clip stored in `assets/videos/`. GitHub rejects files over 100 MB.

## Keep in mind

This repository is public, including its history. Do not add a portrait, email address, phone number,
street address or the CV PDF, and only publish lab or work photos the employer has cleared.
