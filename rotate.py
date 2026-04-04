import sys
from PIL import Image

path = sys.argv[1]
print(f"Loading {path}...")
img = Image.open(path)
print("Rotating 90 degrees clockwise...")
# Pillow's rotate is counter-clockwise, so we use -90 (or 270)
# expand=True ensures the dimensions are swapped to fit the rotated image
img_rotated = img.rotate(90, expand=True)

print("Saving...")
img_rotated.save(path)
print("Done!")
