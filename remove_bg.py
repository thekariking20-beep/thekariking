import sys
import rembg
import os

input_path = sys.argv[1]
output_path = sys.argv[2]

print("Loading founder image...")
with open(input_path, 'rb') as i:
    input_data = i.read()

print("Removing background...")
# Use the correct alpha matting configuration if possible, but default is usually fine
output_data = rembg.remove(input_data)

print("Saving image...")
with open(output_path, 'wb') as o:
    o.write(output_data)

print("Done!")
