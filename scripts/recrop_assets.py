from PIL import Image
import os

src = r"C:\Users\souki\AppData\Local\Temp\misk-clinics-preview"
slices = r"C:\Users\souki\AppData\Local\Temp\misk-clinics-slices"
out = r"c:\Dev\miskClinics\public\images"
os.makedirs(out, exist_ok=True)


def save(im, box, name):
    crop = im.crop(box).convert("RGB")
    crop.save(os.path.join(out, name), "JPEG", quality=88, optimize=True)
    print(name, crop.size)


home = Image.open(os.path.join(src, "1440w.png"))
doctors = Image.open(os.path.join(src, "Doctors.png"))
footer = Image.open(os.path.join(src, "Footer.png"))
ba = Image.open(os.path.join(src, "Before & After.png"))
cases = Image.open(os.path.join(src, "Case Studies B&A.png"))
mhiri = Image.open(os.path.join(src, "Dr Mohamed Mhiri.png"))
home01 = Image.open(os.path.join(slices, "home_01.png"))
home03 = Image.open(os.path.join(slices, "home_03.png"))
home00 = Image.open(os.path.join(slices, "home_00.png"))
ba00 = Image.open(os.path.join(slices, "Before_and_After_00.png"))
ba01 = Image.open(os.path.join(slices, "Before_and_After_01.png"))
ba02 = Image.open(os.path.join(slices, "Before_and_After_02.png"))
cs00 = Image.open(os.path.join(slices, "Case_Studies_BandA_00.png"))
cs01 = Image.open(os.path.join(slices, "Case_Studies_BandA_01.png"))
cs03 = Image.open(os.path.join(slices, "Case_Studies_BandA_03.png"))
doc00 = Image.open(os.path.join(slices, "Doctors_00.png"))
doc01 = Image.open(os.path.join(slices, "Doctors_01.png"))
mh00 = Image.open(os.path.join(slices, "Dr_Mohamed_Mhiri_00.png"))

save(footer, (90, 150, 410, 315), "logo.jpg")
save(home00, (30, 18, 215, 108), "logo-header.jpg")
save(home00, (20, 220, 820, 900), "hero-doctors.jpg")

# Doctor portraits from listing
save(doc00, (70, 470, 500, 800), "doctor-mohamed-mhiri.jpg")
save(doc00, (520, 470, 960, 800), "doctor-mahdi-souki.jpg")
save(doc00, (990, 470, 1420, 800), "doctor-omar-mechi.jpg")
save(doc01, (70, 175, 500, 620), "doctor-ali-othman.jpg")
save(doc01, (520, 175, 960, 620), "doctor-fakhri-dhouibi.jpg")

# Homepage doctor cards
save(home01, (240, 0, 730, 720), "doctor-card-fakhri.jpg")
save(home01, (750, 0, 1240, 720), "doctor-card-mhiri.jpg")

# Homepage B&A
save(home01, (80, 740, 740, 1560), "ba-4000.jpg")
save(home01, (780, 740, 1440, 1560), "ba-4500.jpg")

# Clinic mosaic from home_03
save(home03, (70, 880, 1455, 1590), "clinic-gallery.jpg")
save(home03, (70, 900, 720, 1585), "clinic-reception.jpg")
save(home03, (740, 900, 1090, 1235), "clinic-waiting.jpg")
save(home03, (1110, 900, 1455, 1235), "clinic-meeting.jpg")
save(home03, (740, 1255, 1090, 1585), "clinic-wash.jpg")
save(home03, (1110, 1255, 1455, 1585), "clinic-treatment.jpg")

# B&A results
save(ba00, (318, 500, 640, 890), "result-01.jpg")
save(ba00, (655, 500, 977, 890), "result-02.jpg")
save(ba00, (992, 500, 1314, 890), "result-03.jpg")
save(ba01, (318, 10, 640, 400), "result-04.jpg")
save(ba01, (655, 10, 977, 400), "result-05.jpg")
save(ba01, (992, 10, 1314, 400), "result-06.jpg")
save(ba01, (318, 415, 640, 800), "result-07.jpg")
save(ba01, (655, 415, 977, 800), "result-08.jpg")
save(ba01, (992, 415, 1314, 800), "result-09.jpg")
save(ba02, (318, 40, 640, 430), "result-10.jpg")
save(ba02, (655, 40, 977, 430), "result-11.jpg")
save(ba02, (992, 40, 1314, 430), "result-12.jpg")

# Case studies
save(cs00, (40, 430, 490, 700), "case-rhys.jpg")
save(cs00, (510, 430, 960, 700), "case-mike.jpg")
save(cs01, (40, 40, 490, 430), "case-lewis.jpg")
save(cs01, (510, 40, 960, 430), "case-johannes.jpg")
save(cs01, (40, 455, 490, 845), "case-gareth.jpg")
save(cs01, (510, 455, 960, 845), "case-clive.jpg")
save(cs03, (40, 20, 490, 410), "case-bryan.jpg")
save(cs03, (510, 20, 960, 410), "case-kevin.jpg")

save(mh00, (70, 430, 860, 860), "mhiri-portrait.jpg")

# Founders from home ~ y 18880
save(home, (80, 18890, 540, 19640), "founders.jpg")

# Journey strip
save(home, (70, 17940, 1455, 18490), "journey-strip.jpg")

# Procedure
save(home, (880, 12420, 1450, 13180), "procedure-marking.jpg")

print("recrop done")
