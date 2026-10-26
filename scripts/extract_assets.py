from PIL import Image
import os
import shutil
import zipfile

src = r"C:\Users\souki\AppData\Local\Temp\misk-clinics-preview"
out = r"c:\Dev\miskClinics\public\images"
os.makedirs(out, exist_ok=True)

zip_path = r"c:\Dev\miskClinics\Misk Clinics.zip"
if not os.path.exists(os.path.join(src, "1440w.png")):
    os.makedirs(src, exist_ok=True)
    with zipfile.ZipFile(zip_path) as z:
        z.extractall(src)


def save_crop(im, box, name, scale=None):
    crop = im.crop(box)
    if scale:
        crop = crop.resize(
            (int(crop.width * scale), int(crop.height * scale)), Image.Resampling.LANCZOS
        )
    path = os.path.join(out, name)
    crop.convert("RGB").save(path, "JPEG", quality=86, optimize=True)
    print(name, crop.size)


home = Image.open(os.path.join(src, "1440w.png"))
doctors = Image.open(os.path.join(src, "Doctors.png"))
footer = Image.open(os.path.join(src, "Footer.png"))
ba = Image.open(os.path.join(src, "Before & After.png"))
cases = Image.open(os.path.join(src, "Case Studies B&A.png"))
case_detail = Image.open(os.path.join(src, "Case Studies B&A-1.png"))
mhiri = Image.open(os.path.join(src, "Dr Mohamed Mhiri.png"))
blog = Image.open(os.path.join(src, "Blog.png"))
blog_content = Image.open(os.path.join(src, "Blog Content.png"))
contact = Image.open(os.path.join(src, "Contact.png"))
cost = Image.open(os.path.join(src, "Cost.png"))

# Logo from footer (left)
save_crop(footer, (40, 200, 430, 430), "logo-on-dark.jpg")
# Also keep a tighter crop
save_crop(footer, (70, 220, 390, 400), "logo.jpg")

# Header logo from homepage
save_crop(home, (28, 18, 210, 108), "logo-header.jpg")

# Hero doctors
save_crop(home, (40, 230, 820, 920), "hero-doctors.jpg")

# Rating badges
save_crop(home, (880, 700, 1480, 830), "rating-badges.jpg")

# Doctor cards from Doctors page
# Row 1
save_crop(doctors, (70, 390, 500, 1080), "doctor-mohamed-mhiri.jpg")
save_crop(doctors, (530, 390, 960, 1080), "doctor-mahdi-souki.jpg")
save_crop(doctors, (990, 390, 1420, 1080), "doctor-omar-mechi.jpg")
# Row 2
save_crop(doctors, (70, 1120, 500, 1810), "doctor-ali-othman.jpg")
save_crop(doctors, (530, 1120, 960, 1810), "doctor-fakhri-dhouibi.jpg")

# Homepage carousel doctors (wave cards) from home_01 y=1600
save_crop(home, (250, 1600, 720, 2320), "doctor-card-fakhri.jpg")
save_crop(home, (760, 1600, 1230, 2320), "doctor-card-mhiri.jpg")

# B&A homepage cards
save_crop(home, (80, 2680, 730, 3520), "ba-4000.jpg")
save_crop(home, (780, 2680, 1430, 3520), "ba-4500.jpg")

# Hair strands philosophy graphic
save_crop(home, (900, 3680, 1480, 4480), "philosophy-hair.jpg")

# Clinic mosaic as one block
save_crop(home, (70, 5750, 1460, 7180), "clinic-gallery.jpg")

# Individual clinic photos
save_crop(home, (70, 5880, 730, 7180), "clinic-reception.jpg")
save_crop(home, (750, 5880, 1095, 6520), "clinic-waiting.jpg")
save_crop(home, (1110, 5880, 1455, 6520), "clinic-meeting.jpg")
save_crop(home, (750, 6550, 1095, 7180), "clinic-wash.jpg")
save_crop(home, (1110, 6550, 1455, 7180), "clinic-treatment.jpg")

# Techniques collage (dark section)
save_crop(home, (70, 8050, 780, 9300), "techniques-collage.jpg")

# Founders
save_crop(home, (70, 18680, 520, 19380), "founders.jpg")

# Journey photos
save_crop(home, (70, 17920, 1455, 18500), "journey-strip.jpg")

# Procedure photo
save_crop(home, (900, 12380, 1450, 13220), "procedure-marking.jpg")

# Technique cards row
save_crop(home, (80, 14480, 470, 15220), "tech-sapphire.jpg")
save_crop(home, (500, 14480, 890, 15220), "tech-dhi.jpg")
save_crop(home, (920, 14480, 1310, 15220), "tech-manuel.jpg")
save_crop(home, (80, 15250, 470, 15980), "tech-body.jpg")
save_crop(home, (500, 15250, 890, 15980), "tech-unshaven.jpg")
save_crop(home, (920, 15250, 1310, 15980), "tech-longfue.jpg")

# Treatment thumbs
save_crop(home, (80, 16780, 330, 17280), "treat-men.jpg")
save_crop(home, (350, 16780, 600, 17280), "treat-women.jpg")
save_crop(home, (620, 16780, 870, 17280), "treat-afro.jpg")
save_crop(home, (900, 16780, 1070, 17280), "treat-beard.jpg")
save_crop(home, (1090, 16780, 1260, 17280), "treat-eyebrow.jpg")
save_crop(home, (1280, 16780, 1450, 17280), "treat-sideburn.jpg")

# Before & After gallery cards (4 col grid)
# Page header ~420, then filters ~520, cards start ~560
ba_start_y = 620
card_w, card_h = 310, 390
gap_x, gap_y = 20, 18
origin_x = 70
for i in range(16):
    r, c = divmod(i, 4)
    x = origin_x + c * (card_w + gap_x)
    y = ba_start_y + r * (card_h + gap_y)
    save_crop(ba, (x, y, x + card_w, y + card_h), f"result-{i + 1:02d}.jpg")

# Case studies covers
save_crop(cases, (70, 380, 680, 780), "case-rhys.jpg")
save_crop(cases, (700, 380, 1310, 780), "case-mike.jpg")
save_crop(cases, (70, 920, 680, 1320), "case-lewis.jpg")
save_crop(cases, (700, 920, 1310, 1320), "case-johannes.jpg")
save_crop(cases, (70, 1460, 680, 1860), "case-gareth.jpg")
save_crop(cases, (700, 1460, 1310, 1860), "case-clive.jpg")
save_crop(cases, (70, 2000, 680, 2400), "case-bryan.jpg")
save_crop(cases, (700, 2000, 1310, 2400), "case-kevin.jpg")

save_crop(case_detail, (70, 320, 900, 820), "case-lewis-hero.jpg")
save_crop(mhiri, (70, 280, 780, 820), "mhiri-portrait.jpg")

# Blog hero from article
save_crop(blog_content, (80, 280, 900, 820), "blog-msm.jpg")

# Blog listing thumbs - first row
save_crop(blog, (70, 360, 470, 720), "blog-1.jpg")
save_crop(blog, (490, 360, 890, 720), "blog-2.jpg")
save_crop(blog, (910, 360, 1310, 720), "blog-3.jpg")
save_crop(blog, (70, 900, 470, 1260), "blog-4.jpg")
save_crop(blog, (490, 900, 890, 1260), "blog-5.jpg")
save_crop(blog, (910, 900, 1310, 1260), "blog-6.jpg")

# Cost packages
save_crop(cost, (70, 420, 1450, 1180), "packages.jpg")
save_crop(cost, (80, 4200, 1450, 4680), "norwood.jpg")

# Map placeholder from contact
save_crop(contact, (70, 280, 900, 780), "map.jpg")

# Copy png widgets
for name, dest in [
    ("Container-8.png", "whatsapp-popup.png"),
    ("Button - Close chat window.png", "whatsapp-fab.png"),
]:
    shutil.copy(os.path.join(src, name), os.path.join(out, dest))
    print("copied", dest)

print("done")
