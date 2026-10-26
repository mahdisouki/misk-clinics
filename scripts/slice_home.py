from PIL import Image
import os

src = r"C:\Users\souki\AppData\Local\Temp\misk-clinics-preview"
out = r"C:\Users\souki\AppData\Local\Temp\misk-clinics-slices"
os.makedirs(out, exist_ok=True)

im = Image.open(os.path.join(src, "1440w.png"))
w, h = im.size
slice_h = 1600
n = 0
y = 0
while y < h:
    box = (0, y, w, min(y + slice_h, h))
    crop = im.crop(box)
    path = os.path.join(out, f"home_{n:02d}.png")
    crop.save(path, optimize=True)
    print(path, crop.size, "y", y)
    n += 1
    y += slice_h
print("done", n)
