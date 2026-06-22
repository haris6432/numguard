"""
Generates NumGuard's branded app icons (shield + alert mark, navy/amber palette)
to replace the generic Expo placeholder assets. Matches the same mark used in
the website's favicon.svg, so brand is consistent across web and mobile.
"""
from PIL import Image, ImageDraw

INK = (15, 27, 45, 255)        # #0F1B2D
AMBER = (232, 163, 61, 255)     # #E8A33D
TRANSPARENT = (0, 0, 0, 0)


def shield_path(size, margin_ratio=0.06):
    """Returns the shield outline points scaled to `size`, matching the
    favicon.svg proportions (path defined on a 64x64 viewbox)."""
    scale = size / 64
    m = margin_ratio * size  # extra breathing room inside the canvas

    def pt(x, y):
        return (x * scale, y * scale)

    # Approximate the SVG's shield path as a smooth polygon (good enough at
    # the resolutions icons render at; corners get anti-aliased by supersampling).
    points = [
        pt(32, 4), pt(58, 14), pt(58, 30),
        pt(58, 46), pt(47, 56), pt(32, 60),
        pt(17, 56), pt(6, 46), pt(6, 30), pt(6, 14),
    ]
    return points


def draw_shield(draw, size, fill, supersample=4):
    pts = shield_path(size)
    # Use a smoother hand-drawn shield via rounded polygon approximation:
    # top point, two shoulders, two rounded sides curving to a bottom point.
    cx = size / 2
    top_y = size * 0.06
    shoulder_y = size * 0.22
    mid_y = size * 0.62
    bottom_y = size * 0.94
    left_x = size * 0.09
    right_x = size * 0.91

    path = [
        (cx, top_y),
        (right_x, shoulder_y),
        (right_x, mid_y),
        (cx, bottom_y),
        (left_x, mid_y),
        (left_x, shoulder_y),
    ]
    draw.polygon(path, fill=fill)


def shield_polygon(pad, inner_size, cx, num_curve_points=14):
    """Builds a proper shield silhouette: flat-ish top with slight peak,
    straight shoulders widening out, then sides curving smoothly inward to a
    single rounded point at the bottom -- the classic shield/badge shape."""
    import math

    top_y = pad + inner_size * 0.05
    shoulder_y = pad + inner_size * 0.16
    curve_start_y = pad + inner_size * 0.58
    bottom_y = pad + inner_size * 0.97
    left_x = pad + inner_size * 0.06
    right_x = pad + inner_size * 0.94

    points = [
        (cx, top_y),
        (right_x, shoulder_y),
        (right_x, curve_start_y),
    ]

    # Smooth curve from the right side down to the bottom point
    for i in range(1, num_curve_points):
        t = i / num_curve_points
        # Ease the curve so it hugs the side longer then sweeps to the point
        angle = t * (math.pi / 2)
        x = right_x - (right_x - cx) * math.sin(angle)
        y = curve_start_y + (bottom_y - curve_start_y) * math.sin(angle)
        points.append((x, y))

    points.append((cx, bottom_y))

    for i in range(num_curve_points - 1, 0, -1):
        t = i / num_curve_points
        angle = t * (math.pi / 2)
        x = left_x + (cx - left_x) * math.sin(angle)
        y = curve_start_y + (bottom_y - curve_start_y) * math.sin(angle)
        points.append((x, y))

    points.append((left_x, curve_start_y))
    points.append((left_x, shoulder_y))

    return points


def make_icon(size=1024, with_padding=False, bg=None):
    img = Image.new('RGBA', (size, size), bg if bg else TRANSPARENT)
    draw = ImageDraw.Draw(img)

    pad = size * 0.12 if with_padding else 0
    inner_size = size - 2 * pad
    shield_layer = Image.new('RGBA', (size, size), TRANSPARENT)
    sdraw = ImageDraw.Draw(shield_layer)

    cx = size / 2
    path = shield_polygon(pad, inner_size, cx)
    sdraw.polygon(path, fill=INK)
    img = Image.alpha_composite(img, shield_layer)
    draw = ImageDraw.Draw(img)

    # Amber alert mark: dot + bar, centered in the upper-middle of the shield
    dot_r = inner_size * 0.07
    dot_cx = cx
    dot_cy = pad + inner_size * 0.34
    draw.ellipse(
        [dot_cx - dot_r, dot_cy - dot_r, dot_cx + dot_r, dot_cy + dot_r],
        fill=AMBER,
    )

    bar_w = inner_size * 0.09
    bar_top = dot_cy + dot_r * 1.9
    bar_bottom = pad + inner_size * 0.70
    radius = bar_w / 2
    draw.rounded_rectangle(
        [cx - bar_w / 2, bar_top, cx + bar_w / 2, bar_bottom],
        radius=radius,
        fill=AMBER,
    )

    return img


def supersampled(size, factory, **kwargs):
    big = factory(size * 4, **kwargs)
    return big.resize((size, size), Image.LANCZOS)


# 1. Main app icon (1024x1024, navy shield on transparent -- Expo adds its own
#    background per-platform, but iOS needs an opaque background so we composite
#    onto paper color for that one specifically per Expo's icon requirements).
main_icon = supersampled(1024, make_icon, with_padding=False)
# Composite onto paper background for the flat icon.png (used as fallback/iOS base)
paper_bg = Image.new('RGBA', (1024, 1024), (250, 247, 240, 255))  # #FAF7F0
flat_icon = Image.alpha_composite(paper_bg, main_icon)
flat_icon.convert('RGB').save('assets/icon.png')

# 2. Android adaptive icon foreground -- shield mark only, transparent background,
#    Android composites this over the backgroundImage at runtime.
adaptive_fg = supersampled(1024, make_icon, with_padding=True)
adaptive_fg.save('assets/android-icon-foreground.png')

# 3. Android adaptive icon background -- solid ink navy fill
bg_layer = Image.new('RGBA', (1024, 1024), INK)
bg_layer.save('assets/android-icon-background.png')

# 4. Android monochrome icon (for themed icons on Android 13+) -- white shield
#    silhouette on transparent, as required by the monochrome icon spec.
mono_size = 1024
mono_img = Image.new('RGBA', (mono_size, mono_size), TRANSPARENT)
mono_big = make_icon(mono_size * 4, with_padding=True)
# Recolor: take alpha channel, fill white
alpha = mono_big.split()[-1]
white_layer = Image.new('RGBA', mono_big.size, (255, 255, 255, 255))
white_layer.putalpha(alpha)
mono_img = white_layer.resize((mono_size, mono_size), Image.LANCZOS)
mono_img.save('assets/android-icon-monochrome.png')

# 5. Favicon (web) -- small flat icon
favicon = flat_icon.resize((196, 196), Image.LANCZOS)
favicon.convert('RGB').save('assets/favicon.png')

# 6. Splash icon -- shield mark only, transparent bg, used centered on splash screen
splash = supersampled(1024, make_icon, with_padding=True)
splash.save('assets/splash-icon.png')

print("Generated: icon.png, android-icon-foreground.png, android-icon-background.png, android-icon-monochrome.png, favicon.png, splash-icon.png")
