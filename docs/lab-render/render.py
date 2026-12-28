"""Renders every lab image used on the site into ./out."""
import os

HERE = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(HERE, "lab.py")).read())

OUT = os.path.join(HERE, "out")
FRAMES, REST = 25, 20  # keep in step with app/components/home/HeroScene.tsx
SCALE = (29 / 35) / (REST / (FRAMES - 1))

hero_frame(29 / 35)
render(f"{OUT}/hero.png", 1920, 1080, 128)
view(*VIEWS["mobile"]["v"])
render(f"{OUT}/hero-phone.png", 1080, 1080, 72)

pose(RB, *POSE)
for name in ("wide", "arm", "printer", "electronics", "workstation"):
    S.view_settings.exposure = 0.15 if name == "wide" else 0.35
    view(*VIEWS[name]["v"])
    render(f"{OUT}/{name}.png", 1600, 1000, 72)

S.view_settings.exposure = 0
for i in range(FRAMES):
    hero_frame(i / (FRAMES - 1) * SCALE)
    render(f"{OUT}/frames/{i:02d}.png", 1600, 900, 28)
