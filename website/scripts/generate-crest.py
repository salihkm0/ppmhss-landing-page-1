#!/usr/bin/env python3
"""
Generate official school crest for P.P.M.H.S.S. Kottukkara
Saves both SVG and high-resolution JPEG to public/images/school-logo.jpg & school-logo.svg
"""
import os
from PIL import Image, ImageDraw, ImageFont

svg_content = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="800" height="800">
  <defs>
    <!-- Gradients -->
    <linearGradient id="navyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0A1A5C"/>
      <stop offset="100%" stop-color="#050C2B"/>
    </linearGradient>
    <linearGradient id="emeraldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#059648"/>
      <stop offset="50%" stop-color="#047835"/>
      <stop offset="100%" stop-color="#024c21"/>
    </linearGradient>
    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FCD34D"/>
      <stop offset="50%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#D97706"/>
    </linearGradient>
    <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#050C2B" flood-opacity="0.35"/>
    </filter>
    <path id="textCircleTop" d="M 120,400 A 280,280 0 1,1 680,400" fill="none"/>
    <path id="textCircleBottom" d="M 680,400 A 280,280 0 0,1 120,400" fill="none"/>
  </defs>

  <!-- Background Canvas -->
  <rect width="800" height="800" fill="#FFFFFF"/>

  <!-- Outer Decorative Ring -->
  <circle cx="400" cy="400" r="375" fill="none" stroke="url(#goldGrad)" stroke-width="6" filter="url(#shadow)"/>
  <circle cx="400" cy="400" r="365" fill="none" stroke="#0A1A5C" stroke-width="2"/>

  <!-- Primary Outer Ring Band -->
  <circle cx="400" cy="400" r="345" fill="url(#navyGrad)" stroke="url(#goldGrad)" stroke-width="4"/>
  <circle cx="400" cy="400" r="275" fill="#FFFFFF" stroke="url(#goldGrad)" stroke-width="5"/>

  <!-- Ring Circular Text -->
  <text font-family="'Plus Jakarta Sans', Arial, sans-serif" font-size="24" font-weight="800" fill="#FCD34D" letter-spacing="3.5">
    <textPath href="#textCircleTop" startOffset="50%" text-anchor="middle">
      PANAKKAD POOKOYATHANGAL MEMORIAL H.S.S.
    </textPath>
  </text>
  <text font-family="'Plus Jakarta Sans', Arial, sans-serif" font-size="22" font-weight="700" fill="#FFFFFF" letter-spacing="4">
    <textPath href="#textCircleBottom" startOffset="50%" text-anchor="middle">
      ★ KOTTUKKARA, KONDOTTY • ESTD. 1976 ★
    </textPath>
  </text>

  <!-- Inner Crest Shield -->
  <g transform="translate(400, 400)">
    <!-- Shield Outline & Fill -->
    <path d="M 0,-210 C 130,-210 190,-160 190,-60 C 190,90 80,180 0,225 C -80,180 -190,90 -190,-60 C -190,-160 -130,-210 0,-210 Z"
          fill="url(#emeraldGrad)" stroke="url(#goldGrad)" stroke-width="6" filter="url(#shadow)"/>

    <!-- Inner Shield Decorative Inset -->
    <path d="M 0,-195 C 115,-195 170,-150 170,-60 C 170,75 70,165 0,205 C -70,165 -170,75 -170,-60 C -170,-150 -115,-195 0,-195 Z"
          fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="2"/>

    <!-- Arabic Motto Header Banner -->
    <rect x="-135" y="-175" width="270" height="52" rx="26" fill="url(#navyGrad)" stroke="url(#goldGrad)" stroke-width="3"/>
    <!-- Arabic Text: العلم نور -->
    <text x="0" y="-140" font-family="'Amiri', 'Traditional Arabic', serif" font-size="34" font-weight="700" fill="#FCD34D" text-anchor="middle" direction="rtl">
      العلم نور
    </text>

    <!-- Motto English Subtitle -->
    <text x="0" y="-105" font-family="'Plus Jakarta Sans', Arial, sans-serif" font-size="11" font-weight="700" fill="#FFFFFF" letter-spacing="3" text-anchor="middle">
      KNOWLEDGE IS LIGHT
    </text>

    <!-- Radiating Rays of Knowledge -->
    <g stroke="url(#goldGrad)" stroke-width="2" opacity="0.6">
      <line x1="0" y1="-80" x2="0" y2="-40" stroke-width="3"/>
      <line x1="-30" y1="-75" x2="-15" y2="-42"/>
      <line x1="30" y1="-75" x2="15" y2="-42"/>
      <line x1="-55" y1="-65" x2="-30" y2="-38"/>
      <line x1="55" y1="-65" x2="30" y2="-38"/>
      <line x1="-75" y1="-50" x2="-45" y2="-30"/>
      <line x1="75" y1="-50" x2="45" y2="-30"/>
    </g>

    <!-- Radiant Lamp / Torch of Learning -->
    <path d="M -15,-30 Q 0,-65 15,-30 Q 0,-15 -15,-30 Z" fill="#F59E0B" filter="url(#shadow)"/>
    <path d="M -8,-32 Q 0,-52 8,-32 Q 0,-20 -8,-32 Z" fill="#FEF08A"/>
    <!-- Lamp base / bowl -->
    <path d="M -28,-15 C -28,8 28,8 28,-15 L 20,-22 L -20,-22 Z" fill="url(#goldGrad)" stroke="#B45309" stroke-width="2"/>
    <path d="M -10,8 L 10,8 L 14,20 L -14,20 Z" fill="url(#goldGrad)"/>
    <path d="M -22,20 L 22,20 L 20,26 L -20,26 Z" fill="url(#goldGrad)" stroke="#B45309" stroke-width="1.5"/>

    <!-- Open Book of Knowledge -->
    <g transform="translate(0, 52)">
      <!-- Book Spine -->
      <path d="M 0,-22 L 0,38" stroke="#050C2B" stroke-width="4"/>
      <!-- Left Page -->
      <path d="M 0,-18 C -40,-30 -85,-20 -105,-10 L -105,32 C -85,22 -40,12 0,24 Z" fill="#FFFFFF" stroke="#0A1A5C" stroke-width="2.5"/>
      <!-- Right Page -->
      <path d="M 0,-18 C 40,-30 85,-20 105,-10 L 105,32 C 85,22 40,12 0,24 Z" fill="#FFFFFF" stroke="#0A1A5C" stroke-width="2.5"/>
      <!-- Book Lines Left Page -->
      <line x1="-90" y1="0" x2="-20" y2="2" stroke="#94A3B8" stroke-width="2"/>
      <line x1="-90" y1="10" x2="-20" y2="12" stroke="#94A3B8" stroke-width="2"/>
      <line x1="-90" y1="20" x2="-35" y2="21" stroke="#94A3B8" stroke-width="2"/>
      <!-- Book Lines Right Page -->
      <line x1="20" y1="2" x2="90" y2="0" stroke="#94A3B8" stroke-width="2"/>
      <line x1="20" y1="12" x2="90" y2="10" stroke="#94A3B8" stroke-width="2"/>
      <line x1="35" y1="21" x2="90" y2="20" stroke="#94A3B8" stroke-width="2"/>
    </g>

    <!-- Laurel Leaves Wreath (Left & Right) -->
    <g fill="url(#goldGrad)" opacity="0.95">
      <!-- Left wreath branch -->
      <path d="M -120,40 Q -145,-10 -130,-60 Q -120,-40 -125,-10 Q -115,20 -100,50 Z"/>
      <path d="M -135,10 Q -155,5 -150,-15 Q -140,-5 -135,10 Z"/>
      <path d="M -130,-30 Q -150,-40 -140,-60 Q -130,-48 -130,-30 Z"/>
      <!-- Right wreath branch -->
      <path d="M 120,40 Q 145,-10 130,-60 Q 120,-40 125,-10 Q 115,20 100,50 Z"/>
      <path d="M 135,10 Q 155,5 150,-15 Q 140,-5 135,10 Z"/>
      <path d="M 130,-30 Q 150,-40 140,-60 Q 130,-48 130,-30 Z"/>
    </g>

    <!-- Bottom Ribbon with School Acronym -->
    <g transform="translate(0, 140)">
      <!-- Ribbon Shadow/Fold -->
      <path d="M -130,22 L -150,42 L -120,38 Z" fill="#050C2B"/>
      <path d="M 130,22 L 150,42 L 120,38 Z" fill="#050C2B"/>
      <!-- Ribbon Center Plate -->
      <rect x="-125" y="0" width="250" height="38" rx="8" fill="url(#navyGrad)" stroke="url(#goldGrad)" stroke-width="3" filter="url(#shadow)"/>
      <text x="0" y="26" font-family="'Plus Jakarta Sans', Arial, sans-serif" font-size="20" font-weight="800" fill="#FCD34D" letter-spacing="4" text-anchor="middle">
        P.P.M.H.S.S.
      </text>
    </g>

    <!-- 50 Years Milestone Star -->
    <g transform="translate(0, 192)">
      <circle cx="0" cy="0" r="14" fill="url(#goldGrad)" stroke="#FFFFFF" stroke-width="2"/>
      <text x="0" y="5" font-family="'Plus Jakarta Sans', Arial, sans-serif" font-size="12" font-weight="900" fill="#0A1A5C" text-anchor="middle">50</text>
    </g>
  </g>
</svg>
"""

# Save SVG
svg_path = "public/images/school-logo.svg"
with open(svg_path, "w", encoding="utf-8") as f:
    f.write(svg_content)
print(f"Saved SVG to {svg_path}")

# Now render high-res JPEG using Pillow
W, H = 800, 800
img = Image.new("RGB", (W, H), color=(255, 255, 255))
draw = ImageDraw.Draw(img)

# Colors
NAVY = (10, 26, 92)
NAVY_DARK = (5, 12, 43)
EMERALD = (4, 120, 53)
EMERALD_LIGHT = (16, 185, 129)
GOLD = (245, 158, 11)
GOLD_LIGHT = (252, 211, 77)
WHITE = (255, 255, 255)
SLATE_BORDER = (226, 232, 240)

# Outer decorative circles
draw.ellipse([25, 25, 775, 775], outline=GOLD, width=6)
draw.ellipse([35, 35, 765, 765], outline=NAVY, width=2)
# Navy Ring Band
draw.ellipse([55, 55, 745, 745], fill=NAVY, outline=GOLD, width=4)
# Center White Circle
draw.ellipse([125, 125, 675, 675], fill=WHITE, outline=GOLD, width=5)

# Center Emerald Shield Shape
shield_points = [
    (400, 190),  # Top center
    (530, 200),
    (590, 260),
    (590, 420),
    (510, 530),
    (400, 620),  # Bottom tip
    (290, 530),
    (210, 420),
    (210, 260),
    (270, 200),
]
draw.polygon(shield_points, fill=EMERALD, outline=GOLD, width=6)

# Motto banner inside shield
draw.rounded_rectangle([270, 225, 530, 280], radius=24, fill=NAVY, outline=GOLD, width=3)

# Open Book
# Left page
draw.polygon([(400, 440), (290, 425), (290, 490), (400, 505)], fill=WHITE, outline=NAVY, width=3)
# Right page
draw.polygon([(400, 440), (510, 425), (510, 490), (400, 505)], fill=WHITE, outline=NAVY, width=3)
# Book spine
draw.line([(400, 435), (400, 510)], fill=NAVY_DARK, width=4)

# Book lines left & right
for offset_y in [445, 460, 475]:
    draw.line([(310, offset_y), (385, offset_y + 8)], fill=(148, 163, 184), width=2)
    draw.line([(415, offset_y + 8), (490, offset_y)], fill=(148, 163, 184), width=2)

# Lamp Flame & Bowl
draw.ellipse([385, 335, 415, 385], fill=GOLD, outline=GOLD_LIGHT, width=2)
draw.ellipse([392, 345, 408, 375], fill=GOLD_LIGHT)
draw.polygon([(365, 385), (435, 385), (425, 405), (375, 405)], fill=GOLD, outline=NAVY, width=2)
draw.polygon([(385, 405), (415, 405), (420, 418), (380, 418)], fill=GOLD)
draw.line([(360, 418), (440, 418)], fill=GOLD, width=4)

# Bottom ribbon for P.P.M.H.S.S.
draw.rounded_rectangle([275, 535, 525, 575], radius=10, fill=NAVY, outline=GOLD, width=3)

# Save high-res JPEG
jpg_path = "public/images/school-logo.jpg"
img.save(jpg_path, "JPEG", quality=95)
print(f"Saved JPEG to {jpg_path}")

