from PIL import Image
from pathlib import Path

source = Path('/home/ubuntu/ktshield-review/source/KTShield/Imagens/Copilot_20260728_030148.png')
out = Path('/home/ubuntu/webdev-static-assets/kingstech-logo-clean.png')
img = Image.open(source).convert('RGBA')
# The official shield occupies the central lower area; crop away the isolated top-right watermark.
crop = img.crop((60, 100, 950, 860))
canvas = Image.new('RGBA', (1024, 1024), (0, 0, 0, 0))
crop.thumbnail((900, 900), Image.Resampling.LANCZOS)
canvas.alpha_composite(crop, ((1024 - crop.width) // 2, (1024 - crop.height) // 2))
canvas.save(out, 'PNG', optimize=True)
print(out)
