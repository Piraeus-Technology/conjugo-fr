#!/usr/bin/env python3
"""Generate app icons and splash screen for ConjuGo FR."""

from PIL import Image, ImageDraw, ImageFont
import os

ASSETS_DIR = os.path.join(os.path.dirname(__file__), '..', 'assets')

# Colors — French flag inspired
BLUE = '#002395'
RED = '#ED2939'
WHITE = '#FFFFFF'

LATIN_FONT_PATH = '/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf'


def draw_rounded_rect(draw, xy, radius, fill):
    x0, y0, x1, y1 = xy
    draw.rectangle([x0 + radius, y0, x1 - radius, y1], fill=fill)
    draw.rectangle([x0, y0 + radius, x1, y1 - radius], fill=fill)
    draw.pieslice([x0, y0, x0 + 2 * radius, y0 + 2 * radius], 180, 270, fill=fill)
    draw.pieslice([x1 - 2 * radius, y0, x1, y0 + 2 * radius], 270, 360, fill=fill)
    draw.pieslice([x0, y1 - 2 * radius, x0 + 2 * radius, y1], 90, 180, fill=fill)
    draw.pieslice([x1 - 2 * radius, y1 - 2 * radius, x1, y1], 0, 90, fill=fill)


def generate_icon(size, output_name, adaptive=False):
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    if adaptive:
        draw.rectangle([0, 0, size, size], fill=BLUE)
    else:
        corner_radius = size // 5
        draw_rounded_rect(draw, (0, 0, size, size), corner_radius, BLUE)

    cx, cy = size / 2, size / 2

    # Main text: "FR"
    try:
        main_font = ImageFont.truetype(LATIN_FONT_PATH, int(size * 0.32))
    except:
        main_font = ImageFont.load_default()

    main_text = 'FR'
    bbox = draw.textbbox((0, 0), main_text, font=main_font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    draw.text((cx - tw / 2, cy - th / 2 - size * 0.06), main_text, fill=WHITE, font=main_font)

    # Red accent bar below
    bar_w = int(size * 0.3)
    bar_h = int(size * 0.03)
    draw.rectangle([cx - bar_w / 2, cy + th / 2, cx + bar_w / 2, cy + th / 2 + bar_h], fill=RED)

    # Small "conjugo" text
    try:
        sub_font = ImageFont.truetype(LATIN_FONT_PATH, int(size * 0.08))
    except:
        sub_font = ImageFont.load_default()

    sub_text = 'ConjuGo'
    bbox2 = draw.textbbox((0, 0), sub_text, font=sub_font)
    sw = bbox2[2] - bbox2[0]
    draw.text((cx - sw / 2, cy + th / 2 + bar_h + size * 0.02), sub_text, fill=WHITE, font=sub_font)

    img.save(os.path.join(ASSETS_DIR, output_name))
    print(f'  Generated {output_name} ({size}x{size})')


def generate_favicon(size=48):
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    corner_radius = size // 5
    draw_rounded_rect(draw, (0, 0, size, size), corner_radius, BLUE)

    try:
        font = ImageFont.truetype(LATIN_FONT_PATH, int(size * 0.4))
    except:
        font = ImageFont.load_default()

    text = 'FR'
    bbox = draw.textbbox((0, 0), text, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    draw.text((size / 2 - tw / 2, size / 2 - th / 2 - 2), text, fill=WHITE, font=font)

    img.save(os.path.join(ASSETS_DIR, 'favicon.png'))
    print(f'  Generated favicon.png ({size}x{size})')


def generate_splash(width=1284, height=2778):
    img = Image.new('RGB', (width, height), BLUE)
    draw = ImageDraw.Draw(img)

    cx, cy = width / 2, height / 2

    try:
        main_font = ImageFont.truetype(LATIN_FONT_PATH, int(width * 0.2))
    except:
        main_font = ImageFont.load_default()

    main_text = 'ConjuGo FR'
    bbox = draw.textbbox((0, 0), main_text, font=main_font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    draw.text((cx - tw / 2, cy - th / 2), main_text, fill=WHITE, font=main_font)

    # Red accent line
    line_w = int(width * 0.15)
    line_h = 6
    draw.rectangle([cx - line_w / 2, cy + th / 2 + height * 0.02,
                     cx + line_w / 2, cy + th / 2 + height * 0.02 + line_h], fill=RED)

    img.save(os.path.join(ASSETS_DIR, 'splash.png'))
    print(f'  Generated splash.png ({width}x{height})')


if __name__ == '__main__':
    print('Generating ConjuGo FR assets...')
    generate_icon(1024, 'icon.png')
    generate_icon(1024, 'adaptive-icon.png', adaptive=True)
    generate_favicon(48)
    generate_splash()
    print('Done!')
