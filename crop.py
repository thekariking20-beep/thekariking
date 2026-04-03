from PIL import Image
import os

path = r'c:\Users\Ragu\Downloads\kariking-main\kariking-main\public\images\founder.png'
img = Image.open(path)
w, h = img.size

print(f"Original size: {w}x{h}")

# The user wants "face and upper body alone".
# Usually, upper body spans from the top of the head down to about 40-50% of the total height for a full body shot.
# We'll take top 2% to 45% to ensure the head is included, and crop some empty space from the sides.

left = w * 0.15
right = w * 0.85
top = h * 0.02
bottom = h * 0.48

cropped = img.crop((left, top, right, bottom))

output_path = r'c:\Users\Ragu\Downloads\kariking-main\kariking-main\public\images\founder_upper.png'
cropped.save(output_path)
print(f"Cropped upper body size: {cropped.size}")
