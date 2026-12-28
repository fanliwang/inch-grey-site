# -*- coding: utf-8 -*-
"""积木AI课 详情页展示板合成库 —— Behance 级横版板 1600x900"""
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = "/Users/qiaoyu/Documents/网站"
SRC = os.path.join(ROOT, "作品 积木ai课")
BUILD = os.path.join(ROOT, "site-assets/jimu-ai/_build")
OUT = os.path.join(ROOT, "site-assets/jimu-ai")
os.makedirs(BUILD, exist_ok=True)

# ---------- palette ----------
GREEN = "#1FC668"
GREEN_D = "#0B9E54"
YELLOW = "#FCC22A"
BLUE = "#3481FF"
INK = "#1A1D21"
SUB = "#6B7280"
LINE = "#E8EAED"
BG = "#F5F6F7"
WHITE = "#FFFFFF"

FD = os.path.expanduser("~/Library/Fonts")
FONTS = {
    "reg":   os.path.join(FD, "HarmonyOS_Sans_SC_Regular.ttf"),
    "med":   os.path.join(FD, "HarmonyOS_Sans_SC_Medium.ttf"),
    "bold":  os.path.join(FD, "HarmonyOS_Sans_SC_Bold.ttf"),
    "light": os.path.join(FD, "HarmonyOS_Sans_SC_Light.ttf"),
    "lat":   os.path.join(FD, "MiSansLatinVF.ttf"),
}
_fcache = {}
def font(weight, size):
    key = (weight, size)
    if key not in _fcache:
        _fcache[key] = ImageFont.truetype(FONTS[weight], size)
    return _fcache[key]

def rgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))

def hx(t): return rgb(t)

# ---------- image helpers ----------
def trim_bg(im, thresh=30, cf=0.12, rf=0.12, pad=0):
    """按行列前景占比收掉背景色边缘（绿/深蓝），返回前景外接矩形裁剪。"""
    im = im.convert("RGB")
    a = np.asarray(im).astype(int)
    h, w, _ = a.shape
    corners = np.concatenate([
        a[:18, :18].reshape(-1, 3), a[:18, -18:].reshape(-1, 3),
        a[-18:, :18].reshape(-1, 3), a[-18:, -18:].reshape(-1, 3)])
    bg = corners.mean(0)
    fg = np.abs(a - bg).sum(2) > thresh
    cols = np.where(fg.mean(0) > cf)[0]
    rows = np.where(fg.mean(1) > rf)[0]
    if len(cols) == 0 or len(rows) == 0:
        return im
    l, r = cols[0], cols[-1] + 1
    t, b = rows[0], rows[-1] + 1
    l = max(0, l - pad); t = max(0, t - pad)
    r = min(w, r + pad); b = min(h, b + pad)
    return im.crop((l, t, r, b))

def rounded(im, rad=28):
    """给图片套圆角透明蒙版。"""
    im = im.convert("RGBA")
    m = Image.new("L", im.size, 0)
    d = ImageDraw.Draw(m)
    d.rounded_rectangle([0, 0, im.width - 1, im.height - 1], radius=rad, fill=255)
    im.putalpha(m)
    return im

def shadow(im, rad=28, blur=24, alpha=40, offset=(0, 18)):
    """生成柔和投影层（透明底）。"""
    sh = Image.new("RGBA", im.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(sh)
    d.rounded_rectangle([0, 0, im.width - 1, im.height - 1], radius=rad, fill=(20, 24, 28, alpha))
    sh = sh.filter(ImageFilter.GaussianBlur(blur))
    layer = Image.new("RGBA", (im.width + blur * 2, im.height + blur * 2 + abs(offset[1])), (0, 0, 0, 0))
    layer.paste(sh, (blur, blur), sh)
    return layer

def new_canvas(w=1600, h=900, bg=WHITE):
    return Image.new("RGB", (w, h), rgb(bg))

# ---------- text helpers ----------
def text_w(draw, s, f):
    if not s: return 0
    b = draw.textbbox((0, 0), s, font=f)
    return b[2] - b[0]

def draw_heading(cv, x, y, eyebrow, title, desc, dark=True, accent=GREEN,
                 ey_size=22, title_size=44, desc_size=21, max_w=1300):
    d = ImageDraw.Draw(cv)
    tcol = hx(INK) if dark else (255, 255, 255)
    scol = hx(SUB) if dark else (235, 240, 237)
    ycur = y
    if eyebrow:
        ef = font("med", ey_size)
        d.text((x, ycur), eyebrow, font=ef, fill=hx(accent) if dark else (255, 255, 255))
        ycur += ey_size + 10
    if title:
        tf = font("bold", title_size)
        d.text((x, ycur), title, font=tf, fill=tcol)
        ycur += title_size + 14
    if desc:
        df = font("reg", desc_size)
        for line in wrap_text(d, desc, df, max_w):
            d.text((x, ycur), line, font=df, fill=scol)
            ycur += desc_size + 10
    return ycur

def wrap_text(draw, s, f, max_w):
    if not s: return []
    lines, cur = [], ""
    for ch in s:
        if ch == "\n":
            lines.append(cur); cur = ""; continue
        if text_w(draw, cur + ch, f) <= max_w:
            cur += ch
        else:
            lines.append(cur); cur = ch
    if cur: lines.append(cur)
    return lines

def paste_phone(cv, phone, x, y, height, rad=26, drop_shadow=True):
    """等高贴入手机，返回实际宽高。"""
    phone = trim_bg(phone)
    w = int(phone.width * height / phone.height)
    phone = phone.resize((w, height), Image.LANCZOS)
    phone = rounded(phone, rad)
    if drop_shadow:
        sh = shadow(phone, rad=rad, blur=22, alpha=34, offset=(0, 16))
        cv.paste(sh, (x - 22, y - 22), sh)
    cv.paste(phone, (x, y), phone)
    return w, height

def load(n):
    return Image.open(os.path.join(SRC, f"{n}.png")).convert("RGB")
