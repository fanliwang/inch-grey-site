# -*- coding: utf-8 -*-
import os
from PIL import Image

ROOT = "/Users/qiaoyu/Documents/网站"
SRC = os.path.join(ROOT, "作品 积木ai课")
OUT = os.path.join(ROOT, "site-assets/jimu-ai")

jobs = [
    ("展示.png", "01.jpg"),
    ("展示备份.png", "02.jpg"),
]

for src, dst in jobs:
    im = Image.open(os.path.join(SRC, src)).convert("RGB")
    w, h = im.size
    if w > 1600:
        nw = 1600
        nh = round(h * nw / w)
        im = im.resize((nw, nh), Image.LANCZOS)
    im.save(os.path.join(OUT, dst), quality=82, optimize=True, progressive=True)
    print(dst, im.size)
