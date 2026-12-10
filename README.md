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
