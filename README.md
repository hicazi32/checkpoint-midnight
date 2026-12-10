# نقطة التفتيش الليلية — Checkpoint Midnight

لعبة ثلاثية الأبعاد: أنت حارس نقطة تفتيش ليلية. تنطلق من منزلك فجراً بسيارتك إلى نقطة العبور، تركن بجانب الكشك، تفحص وثائق المسافرين وصور الجوازات، ثم تعود إلى منزلك ليلاً.

A 3D night-shift checkpoint game: drive from home to the border crossing at dawn, park by the booth, inspect travellers' papers and passport photos, then drive home at night.

## التشغيل / Running it

Any static web server works. The game uses ES modules, so opening `index.html` from the file system will not work.

```bash
cd checkpoint-midnight
python3 -m http.server 8000
# then open http://localhost:8000/
```

It also runs as-is on GitHub Pages (this repository is served at the Pages URL in the repo's About panel).

## التحكم / Controls

- لوحة المفاتيح: `W`/`↑` بنزين، `S`/`↓` فرامل ورجوع، `A`/`D` توجيه، `E`/`Space` فحص، `F`/`T` الكشاف.
- اللمس: أزرار على الشاشة (بنزين، فرامل، يمين، يسار). الواجهة عربية وتعمل بالوضع الأفقي على الهاتف.
- يمكن التبديل بين التحكم باللمس ولوحة المفاتيح من أعلى الشاشة.

## المحتوى / Contents

- `index.html`, `styles.css` — الصفحة والواجهة
- `dist/bundle.js` — كود اللعبة
- `vendor/three` — three.js 0.186.1 (نسخة محلية)
- `vendor/storage.js` — حفظ النتيجة وإعدادات التحكم في المتصفح
- `assets/models` — مجسمات glTF (سيارات، كشك)
- `assets/textures`, `assets/audio`, `assets/portraits`, `assets/fonts`

## ملاحظات / Notes

- The game runs fully offline from these files: no CDN, no external storage service.
- High score and control mode are saved in the browser's localStorage.

المطور: hasanhicazi · hasanhicazi32@gmail.com

## Render cost notes (Dec 2026)

The frame was fill-bound, not geometry-bound: the whole scene is 379 meshes and
9,196 triangles. What costs time is pixels per full-screen pass, so the render
pixel ratio is capped at 1.25 (`Math.min(devicePixelRatio, 1.25)`) rather than 2,
the single shadow-casting spot light uses a 512x512 map, and antialias is off on
the WebGL context because the composer renders into a non-multisampled target,
so the multisampled default framebuffer bought no edge quality.

One trap for anyone raising the resolution later: `UnrealBloomPass` builds its
mip chain from the size passed to `setSize`, and our resize path passes the CSS
size, not the drawing buffer. So bloom was never running at devicePixelRatio
resolution, and its mip chain is deliberately halved on top of that. If you raise
the pixel ratio for a stronger device, bloom does not need to follow it, and the
composite and output passes are the ones that scale with the buffer.
