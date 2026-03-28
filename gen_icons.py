"""
生成海南旅行 App 图标（PWA）
蓝色渐变背景 + 🌴 棕榈树文字
"""
from PIL import Image, ImageDraw, ImageFont
import os

SIZES = [72, 96, 128, 144, 152, 192, 384, 512]
OUT_DIR = os.path.join(os.path.dirname(__file__), 'icons')
os.makedirs(OUT_DIR, exist_ok=True)

def make_icon(size):
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # 圆角矩形背景（蓝色渐变模拟：用叠加层）
    radius = int(size * 0.22)
    # 底色
    draw.rounded_rectangle([0, 0, size-1, size-1], radius=radius, fill=(0, 153, 255, 255))
    # 渐变感（叠加浅蓝色半透明层在上半部分）
    overlay = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    od.rounded_rectangle([0, 0, size-1, size//2], radius=radius, fill=(100, 200, 255, 60))
    img = Image.alpha_composite(img, overlay)
    draw = ImageDraw.Draw(img)

    # 棕榈树 emoji 文字
    emoji = '🌴'
    # 字体大小约为 icon 的 55%
    font_size = int(size * 0.52)
    try:
        # 尝试使用系统 emoji 字体
        font = ImageFont.truetype('seguiemj.ttf', font_size)
    except:
        try:
            font = ImageFont.truetype('C:/Windows/Fonts/seguiemj.ttf', font_size)
        except:
            try:
                font = ImageFont.truetype('C:/Windows/Fonts/Arial.ttf', font_size)
            except:
                font = ImageFont.load_default()

    # 居中绘制
    bbox = draw.textbbox((0, 0), emoji, font=font)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    x = (size - tw) // 2 - bbox[0]
    y = (size - th) // 2 - bbox[1]
    # 偏移微调（emoji 通常需要往上稍移）
    y = y - int(size * 0.03)
    draw.text((x, y), emoji, font=font, embedded_color=True)

    # 保存
    out_path = os.path.join(OUT_DIR, f'icon-{size}.png')
    img.save(out_path, 'PNG')
    print(f'  OK icon-{size}.png')

print('Generating icons...')
for s in SIZES:
    make_icon(s)
print('Done!')
