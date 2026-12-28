# -*- coding: utf-8 -*-
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
import jimu_lib as J
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H = 1600, 900
PAD = 96

def load_crop(k):
    return Image.open(os.path.join(J.BUILD, "crops", f"{k}.png")).convert("RGB")

def save(cv, name):
    cv.save(os.path.join(J.OUT, name), quality=88, progressive=True)
    print(name, cv.size)

def card(d, box, fill=J.WHITE, rad=28, outline=None):
    d.rounded_rectangle(box, radius=rad, fill=fill, outline=outline, width=2)

# ---------- 01 Overview（品牌绿底） ----------
def board_overview():
    cv = J.new_canvas(W, H, J.GREEN)
    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0)); od = ImageDraw.Draw(ov)
    od.ellipse([1080, -260, 1620, 280], fill=(255, 255, 255, 26))
    od.ellipse([-220, 560, 320, 1100], fill=(255, 255, 255, 18))
    cv = Image.alpha_composite(cv.convert("RGBA"), ov).convert("RGB")
    d = ImageDraw.Draw(cv)
    d.text((PAD, 78), "JIMU AI CLASS", font=J.font("med", 24), fill=(255, 255, 255))
    d.text((PAD, 116), "积木AI课", font=J.font("bold", 52), fill=(255, 255, 255))
    desc = "面向青少年的思维 · 语文 · 英语 · 数独 AI 双师课程，沉浸式动画 + 智能互动，让孩子开心启蒙、主动学习。"
    df = J.font("reg", 22)
    for i, line in enumerate(J.wrap_text(d, desc, df, 1000)):
        d.text((PAD, 196 + i * 34), line, font=df, fill=(235, 244, 239))
    phones = ["bian7", "detail6", "mycourse", "pc7"]
    ph = 560
    ims = [J.trim_bg(load_crop(k)) for k in phones]
    ims = [im.resize((int(im.width * ph / im.height), ph), Image.LANCZOS) for im in ims]
    gap = 30
    total = sum(im.width for im in ims) + gap * (len(ims) - 1)
    x = (W - total) // 2; y = 286
    for im in ims:
        r = J.rounded(im, 26); sh = J.shadow(r, rad=26, blur=22, alpha=30, offset=(0, 16))
        cv.paste(sh, (x - 22, y - 22), sh); cv.paste(r, (x, y), r)
        x += im.width + gap
    save(cv, "01.jpg")

# ---------- 02 About（白底） ----------
def board_about():
    cv = J.new_canvas(W, H, J.WHITE)
    J.draw_heading(cv, PAD, 80, "ABOUT JIMU", "项目背景",
        "积木AI课专为青少年开发，符合儿童认知发展规律，覆盖思维、语文、英语、数独等 AI 双师课程，以沉浸式动画配合智能互动，让孩子开心启蒙、主动学习。",
        dark=True, accent=J.GREEN, title_size=44, desc_size=21, max_w=1300)
    items = [
        ("青少年启蒙", "符合儿童认知发展规律，从兴趣出发，让孩子开心启蒙、主动学习。"),
        ("四大课程", "思维 · 语文 · 英语 · 数独，课程体系化、循序渐进地进阶。"),
        ("动画 + AI 双师", "沉浸式动画配合 AI 智能互动，提升学习能力与专注力。"),
        ("教研合作", "联合专业教研机构与全球领先 AI 研发机构，保障内容系统、专业。"),
    ]
    d = ImageDraw.Draw(cv)
    cw, ch, gap = 660, 250, 36
    xs = [PAD, PAD + cw + gap]; ys = [360, 360 + ch + gap]
    for i, (t, desc) in enumerate(items):
        x, y = xs[i % 2], ys[i // 2]
        card(d, [x, y, x + cw, y + ch], fill=J.BG, rad=28)
        d.rounded_rectangle([x + 36, y + 40, x + 88, y + 92], radius=14, fill=J.GREEN)
        d.text((x + 36, y + 44), f"0{i+1}", font=J.font("bold", 24), fill=(255, 255, 255))
        d.text((x + 112, y + 42), t, font=J.font("bold", 28), fill=J.INK)
        for j, line in enumerate(J.wrap_text(d, desc, J.font("reg", 21), cw - 72)):
            d.text((x + 36, y + 128 + j * 32), line, font=J.font("reg", 21), fill=J.SUB)
    save(cv, "02.jpg")

# ---------- 03 行业与竞品（浅灰） ----------
def board_industry():
    cv = J.new_canvas(W, H, J.BG)
    J.draw_heading(cv, PAD, 70, "INDUSTRY & COMPETITORS", "行业与竞品",
        "在线教育打破地域与资源限制，移动端 App 成为主流学习工具；少儿 AI 智能教育赛道竞争激烈，选取斑马、小猴两款代表性产品进行对比。",
        dark=True, accent=J.GREEN, title_size=44, desc_size=21, max_w=1300)
    d = ImageDraw.Draw(cv)
    stats = [("4628", "亿", "市场规模"), ("2.97", "亿", "用户规模"), ("28.1", "%", "规模增长")]
    cw, ch, gap = 360, 220, 36
    x0 = PAD
    for i, (num, unit, label) in enumerate(stats):
        x = x0 + i * (cw + gap)
        card(d, [x, 330, x + cw, 330 + ch], fill=J.WHITE, rad=28)
        d.text((x + 36, 376), num, font=J.font("bold", 56), fill=J.INK)
        d.text((x + 36 + J.text_w(d, num, J.font("bold", 56)) + 8, 400), unit, font=J.font("med", 24), fill=J.SUB)
        d.text((x + 36, 462), label, font=J.font("reg", 22), fill=J.SUB)
    comp = load_crop("compete")
    cw2 = 1400; ch2 = int(comp.height * cw2 / comp.width)
    comp = comp.resize((cw2, ch2), Image.LANCZOS)
    r = J.rounded(comp, 28)
    cv.paste(r, (PAD, 596))
    save(cv, "03.jpg")

# ---------- 04 产品架构（白底） ----------
def board_arch():
    cv = J.new_canvas(W, H, J.WHITE)
    J.draw_heading(cv, PAD, 80, "PRODUCT ARCHITECTURE", "产品架构",
        "围绕首页、课程、商城、我的四大模块组织信息层级，覆盖浏览选购、学习进度、积分兑换与个人管理完整链路。",
        dark=True, accent=J.GREEN, title_size=44, desc_size=21, max_w=1300)
    d = ImageDraw.Draw(cv)
    cols = [
        ("首页", ["搜索切换科目", "Banner 活动位", "金刚区入口", "胶囊 Banner", "瓷片区入口", "课程推荐"]),
        ("课程", ["课程日历", "章节进度", "课程详情", "学员评价", "课程表"]),
        ("商城", ["积木币规则", "商品列表", "活动 Banner", "实物礼品兑换"]),
        ("我的", ["功能区入口", "用户信息", "我的作业 / 订单", "我的会员 / 收藏", "我的工具"]),
    ]
    cw, ch, gap = 330, 430, 28
    x0 = PAD
    for i, (t, items) in enumerate(cols):
        x = x0 + i * (cw + gap)
        card(d, [x, 330, x + cw, 330 + ch], fill=J.BG, rad=28)
        d.rounded_rectangle([x + 30, 366, x + 30 + 10, 420], radius=5, fill=J.GREEN)
        d.text((x + 54, 366), t, font=J.font("bold", 30), fill=J.INK)
        yy = 450
        for it in items:
            d.ellipse([x + 34, yy + 9, x + 44, yy + 19], fill=J.GREEN)
            for j, line in enumerate(J.wrap_text(d, it, J.font("reg", 20), cw - 90)):
                d.text((x + 62, yy + j * 28), line, font=J.font("reg", 20), fill=J.SUB)
            yy += 28 * (len(J.wrap_text(d, it, J.font("reg", 20), cw - 90))) + 16
    save(cv, "04.jpg")

# ---------- 05 线框原型（浅灰） ----------
def board_proto():
    cv = J.new_canvas(W, 1080, J.BG)
    J.draw_heading(cv, PAD, 70, "WIREFRAME PROTOTYPE", "产品原型",
        "先以灰度线框梳理各页面信息结构与模块层级，再进入视觉与界面细化。",
        dark=True, accent=J.GREEN, title_size=44, desc_size=21, max_w=1300)
    proto = load_crop("proto")
    pw = 1300; ph = int(proto.height * pw / proto.width)
    proto = proto.resize((pw, ph), Image.LANCZOS)
    r = J.rounded(proto, 28)
    cv.paste(r, ((W - pw) // 2, 250))
    save(cv, "05.jpg")

# ---------- 06 图标设计（白底） ----------
def board_icons():
    cv = J.new_canvas(W, H, J.WHITE)
    J.draw_heading(cv, PAD, 80, "ICON DESIGN", "图标设计",
        "围绕首页金刚区与个人中心入口，绘制风格统一、识别清晰的彩色功能图标。",
        dark=True, accent=J.GREEN, title_size=44, desc_size=21, max_w=1300)
    i1, i2 = load_crop("icons1"), load_crop("icons2")
    cw = 660; ch1 = int(i1.height * cw / i1.width); ch2 = int(i2.height * cw / i2.width)
    i1 = i1.resize((cw, ch1), Image.LANCZOS); i2 = i2.resize((cw, ch2), Image.LANCZOS)
    r1, r2 = J.rounded(i1, 28), J.rounded(i2, 28)
    cv.paste(r1, (PAD, 330)); cv.paste(r2, (PAD + cw + 36, 330))
    save(cv, "06.jpg")

# ---------- 07 设计规范（白底） ----------
def board_system():
    cv = J.new_canvas(W, H, J.WHITE)
    J.draw_heading(cv, PAD, 70, "DESIGN SYSTEM", "设计规范",
        "以年轻、青春、活力为情绪基调，主色取活力绿，搭配明黄与明亮蓝，文字按三级灰阶建立层级。",
        dark=True, accent=J.GREEN, title_size=40, desc_size=21, max_w=1300)
    d = ImageDraw.Draw(cv)
    # 情绪图
    e1, e2, e3 = load_crop("emo1"), load_crop("emo2"), load_crop("emo3")
    ew = 300
    e1 = e1.resize((ew, int(e1.height * ew / e1.width)), Image.LANCZOS)
    e2 = e2.resize((ew, int(e2.height * ew / e2.width)), Image.LANCZOS)
    e3 = e3.resize((ew, int(e3.height * ew / e3.width)), Image.LANCZOS)
    x, y = PAD, 250
    cv.paste(J.rounded(e1, 24), (x, y))
    cv.paste(J.rounded(e2, 24), (x + ew + 24, y))
    cv.paste(J.rounded(e3, 24), (x + ew + 24, y + e2.height + 24))
    # 色卡
    colors = [("主色", "#1FC668", "活力绿"), ("辅色", "#FCC22A", "明黄"), ("辅色", "#3481FF", "明亮蓝")]
    rx = PAD + 2 * (ew + 24) + 60
    for i, (t, hx, lab) in enumerate(colors):
        yc = 250 + i * 120
        d.rounded_rectangle([rx, yc, rx + 150, yc + 90], radius=20, fill=J.hx(hx))
        d.text((rx + 176, yc + 16), hx, font=J.font("med", 24), fill=J.INK)
        d.text((rx + 176, yc + 52), lab, font=J.font("reg", 20), fill=J.SUB)
    # 文字灰阶
    grays = [("#222222", "一级文字"), ("#BABABA", "二级文字"), ("#9999A1", "三级文字")]
    for i, (hx, lab) in enumerate(grays):
        yc = 250 + i * 120
        d.rounded_rectangle([rx + 560, yc, rx + 710, yc + 90], radius=20, fill=J.hx(hx))
        d.text((rx + 736, yc + 26), lab, font=J.font("reg", 20), fill=J.SUB)
    # 字体层级
    fy = 640
    d.text((PAD, fy), "字体层级", font=J.font("bold", 26), fill=J.INK)
    tiers = [("36", "分栏标题"), ("28", "副标题 / 小卡片"), ("24", "按钮 / 重要正文"), ("18", "标签 / 注释")]
    for i, (sz, lab) in enumerate(tiers):
        x = PAD + i * 330
        d.text((x, fy + 56), sz, font=J.font("bold", 34), fill=J.INK)
        d.text((x, fy + 108), lab, font=J.font("reg", 20), fill=J.SUB)
    save(cv, "07.jpg")

# ---------- 08 首页设计（白底） ----------
def board_home():
    cv = J.new_canvas(W, H, J.WHITE)
    J.draw_heading(cv, PAD, 70, "HOME DESIGN", "首页设计",
        "首页按浏览路径自上而下组织：搜索切换、活动 Banner、金刚区、活动胶囊、瓷片区与课程推荐。",
        dark=True, accent=J.GREEN, title_size=44, desc_size=21, max_w=1100)
    d = ImageDraw.Draw(cv)
    h5 = J.trim_bg(load_crop("home5"))
    ph = 600; pw = int(h5.width * ph / h5.height)
    h5 = h5.resize((pw, ph), Image.LANCZOS)
    cv.paste(J.rounded(h5, 26), (PAD, 230))
    notes = [
        ("搜索模块", "随时切换科目，输入课程或科目关键词快速查询。"),
        ("Banner", "节日或活动促销在 Banner 区集中展示。"),
        ("金刚区", "按使用频次筛选入口，色彩丰富，贴合用户定位。"),
        ("胶囊 Banner", "活动促销以胶囊形式承接，视觉醒目。"),
        ("瓷片区", "0 元试听、学前评测、积木币兑换三入口分区呈现。"),
        ("课程推荐", "推荐当下热门课程与优惠课程。"),
    ]
    rx = PAD + pw + 60; ry = 250
    for t, desc in notes:
        d.rounded_rectangle([rx, ry, rx + 10, ry + 34], radius=5, fill=J.GREEN)
        d.text((rx + 30, ry), t, font=J.font("bold", 26), fill=J.INK)
        for j, line in enumerate(J.wrap_text(d, desc, J.font("reg", 20), 560)):
            d.text((rx + 30, ry + 44 + j * 28), line, font=J.font("reg", 20), fill=J.SUB)
        ry += 108
    save(cv, "08.jpg")

# ---------- 09 课程与学习（浅灰） ----------
def board_course():
    cv = J.new_canvas(W, H, J.BG)
    J.draw_heading(cv, PAD, 70, "COURSE & LEARNING", "课程与学习",
        "从课程选择、我的课程日历到学习进度与课程详情，覆盖完整学习闭环。",
        dark=True, accent=J.GREEN, title_size=44, desc_size=21, max_w=1300)
    phones = ["bian18", "mycourse", "progress", "detail6b"]
    ph = 560
    ims = [J.trim_bg(load_crop(k)) for k in phones]
    ims = [im.resize((int(im.width * ph / im.height), ph), Image.LANCZOS) for im in ims]
    gap = 30
    total = sum(im.width for im in ims) + gap * (len(ims) - 1)
    x = (W - total) // 2; y = 250
    for im in ims:
        r = J.rounded(im, 26); sh = J.shadow(r, rad=26, blur=22, alpha=28, offset=(0, 16))
        cv.paste(sh, (x - 22, y - 22), sh); cv.paste(r, (x, y), r)
        x += im.width + gap
    save(cv, "09.jpg")

# ---------- 10 商城与个人中心（白底） ----------
def board_shop():
    cv = J.new_canvas(W, H, J.WHITE)
    J.draw_heading(cv, PAD, 70, "SHOP & PROFILE", "商城与个人中心",
        "积木币商城展示积分与可兑换实物礼品；个人中心聚合作业、订单、会员、收藏与常用工具入口。",
        dark=True, accent=J.GREEN, title_size=44, desc_size=21, max_w=1300)
    shop = J.trim_bg(load_crop("shop"))
    sw = 620; sh = int(shop.height * sw / shop.width)
    shop = shop.resize((sw, sh), Image.LANCZOS)
    cv.paste(J.rounded(shop, 28), (PAD, 250))
    pc7 = J.trim_bg(load_crop("pc7"))
    ph = 560; pw = int(pc7.width * ph / pc7.height)
    pc7 = pc7.resize((pw, ph), Image.LANCZOS)
    cv.paste(J.rounded(pc7, 26), (PAD + sw + 60, 250))
    save(cv, "10.jpg")

# ---------- 11 全部页面（浅灰） ----------
def board_all():
    cv = J.new_canvas(W, H, J.BG)
    J.draw_heading(cv, PAD, 70, "ALL PAGES", "全部页面",
        "覆盖首页、课程、商城、我的四大模块的全部页面与核心状态。",
        dark=True, accent=J.GREEN, title_size=44, desc_size=21, max_w=1300)
    ap = load_crop("allpages")
    pw = 720; ph = int(ap.height * pw / ap.width)
    ap = ap.resize((pw, ph), Image.LANCZOS)
    cv.paste(J.rounded(ap, 28), ((W - pw) // 2, 200))
    save(cv, "11.jpg")

if __name__ == "__main__":
    board_overview()
    board_about()
    board_industry()
    board_arch()
    board_proto()
    board_icons()
    board_system()
    board_home()
    board_course()
    board_shop()
    board_all()
