# Lab render

The Blender scene behind the images in `public/images/lab`.

```bash
pip install bpy pillow
python screens.py
python render.py
```

`lab.py` builds the scene, `screens.py` draws the pictures on the monitors, and `render.py` saves PNG files to `out/`. Convert them to WebP before use. Expect about 30 minutes on a 4-core computer.
