Checkpoint Midnight (نقطة التفتيش الليلية) — standalone copy
Pulled from the published play page on 2026-12-10.

This is the game exactly as Pillowfort serves it: index.html, styles.css,
dist/bundle.js and the assets folder (models, textures, audio, portraits, fonts).
The three.js library is included under vendor/ so it runs without the CDN.

How to run:
  cd into this folder and start any static web server, for example
    python3 -m http.server 8000
  then open http://localhost:8000/ in a browser.
Opening index.html directly with file:// will not work: browsers block ES modules
and asset loads from the file protocol.

Still loads from the internet: the Pillowfort storage shim
(https://www.gstatic.com/pillowfort/storage/v1.js) and, if it is ever imported,
Rapier physics from jsdelivr. Everything else is local.

The game code is dist/bundle.js (about 1.5 MB, generated). The 3D models are
real glTF files in assets/models: patrol_car.glb, sedan.glb, suv.glb,
pickup.glb, booth_props.glb.
