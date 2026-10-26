from PIL import Image
import os

src = r"C:\Users\souki\AppData\Local\Temp\misk-clinics-preview"
out = r"C:\Users\souki\AppData\Local\Temp\misk-clinics-slices"

def slice_img(name, slice_h=900):
    im = Image.open(os.path.join(src, name))
    w, h = im.size
    stem = os.path.splitext(name)[0].replace(" ", "_").replace("&", "and")
    y = 0
    n = 0
    while y < h:
        crop = im.crop((0, y, w, min(y + slice_h, h)))
        crop.save(os.path.join(out, f"{stem}_{n:02d}.png"))
        print(stem, n, "y", y, crop.size)
        n += 1
        y += slice_h

slice_img("Doctors.png", 800)
slice_img("Before & After.png", 900)
slice_img("Case Studies B&A.png", 700)
slice_img("Footer.png", 719)
slice_img("Dr Mohamed Mhiri.png", 900)
print("ok")
