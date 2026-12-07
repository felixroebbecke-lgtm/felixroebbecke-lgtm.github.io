# felixroebbecke-lgtm.github.io

Personal website of Felix Schulze-Röbbecke: https://felixroebbecke-lgtm.github.io/

Plain HTML and CSS, no build step. Whatever is pushed to `main` goes live after a minute or two.

## Change text

English text is in `index.html`, German text in `de/index.html`. Make every change in **both** files.
Each section starts with a comment such as `EXPERIENCE`.
To add a job or degree, copy a whole `<li>...</li>` block and edit it.

## Replace a picture

Save the new picture over the old file in `assets/images/`, **keeping the same file name**.
Both languages use the same photos. Then update the `alt="..."` text in `index.html` and `de/index.html`.

| File | Shows | Shape |
|---|---|---|
| `gap-waveguide-field.png` | Simulated field in the gap waveguide | any |
| `gap-waveguide-microscope.jpg` | Pins under the microscope, sizes blurred | 4:3 |
| `rotary-joint.jpg` | Rotary joint with mode converter | 3:2 |
| `mmic-transition.png` | Collage of the MMIC transition: models, S-parameters, field plots | any |
| `antenna-concept-v-band.png` | V-band antenna concept | any |
| `radiation-patterns-v-band.png` | Radiation patterns of the V-band antenna concept | same as the antenna concept |
| `drone-antenna-test.jpg` | Drone from above | 3:4, upright |
| `drone-antenna-test-electronics.jpg` | Electronics under the drone, labels covered | 16:9 |

Other shapes work too; the page crops them around the centre. Try to stay under 500 KB per photo.

## Add a video

Replace a project's `<img ...>` line in `index.html` and `de/index.html` with one of these:

```html
<!-- YouTube -->
<iframe src="https://www.youtube-nocookie.com/embed/VIDEO_ID" title="What the video shows" loading="lazy" allowfullscreen></iframe>

<!-- Short clip saved in assets/videos/ (in de/index.html, start the path with ../) -->
<video controls preload="none"><source src="assets/videos/FILE.mp4" type="video/mp4"></video>
```

GitHub rejects files over 100 MB; keep clips under about 25 MB.

## Keep in mind

This repository is public, including its history. Do not add a portrait, email address, phone number,
street address or the CV PDF, and only publish lab or work photos the employer has cleared.
Cover all serial numbers, part numbers, QR codes and measured sizes in photos **before** uploading them.
Of the Schönhofer projects, only the drone test system has photos. The other two stay text only.
