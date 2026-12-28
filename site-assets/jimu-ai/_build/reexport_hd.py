# -*- coding: utf-8 -*-
"""从源 PNG 高清重导积木详情图库：保留 1920 宽，quality 90。"""
import os
from PIL import Image

ROOT = "/Users/qiaoyu/Documents/网站"
SRC = os.path.join(ROOT, "作品 积木ai课")
OUT = os.path.join(ROOT, "site-assets/jimu-ai")

# (源文件, 产物)
jobs = [
    ("展示.png", "01.jpg"),
    ("展示备份.png", "02.jpg"),
    ("1.png", "03.jpg"),
    ("2.png", "04.jpg"),
    ("3.png", "05.jpg"),
    ("4.png", "06.jpg"),
    ("5.png", "07.jpg"),
    ("6.png", "08.jpg"),
    ("7.png", "09.jpg"),
    ("8.png", "10.jpg"),
]

for src, dst in jobs:
    im = Image.open(os.path.join(SRC, src)).convert("RGB")
    w, h = im.size
    # 保留源宽（1920），仅在超宽时缩回 1920；不做二次缩小
    if w > 1920:
        nw = 1920
        im = im.resize((nw, round(h * nw / w)), Image.LANCZOS)
    im.save(os.path.join(OUT, dst), quality=90, optimize=True, progressive=True)
    print(dst, im.size, str(round(os.path.getsize(os.path.join(OUT, dst)) / 1024)) + "KB")
