from PIL import Image, ImageEnhance, ImageFilter
im=Image.open(r'C:\Users\DONG_\.dsh\attachments\v1\objects\4d\4d6dab4215e27b74f289c78237bca6f825dd708ae7612517e3f811af641cd2ba').convert('RGB')
# inner container photograph from clue6 polaroid
crop=im.crop((42,84,184,245)).resize((420,480),Image.LANCZOS)
crop=ImageEnhance.Contrast(crop).enhance(1.08)
crop=ImageEnhance.Sharpness(crop).enhance(1.15)
crop.save(r'G:\dsh文本工作区\TerraLifeSimulation\assets\style6\container-photo.jpg',quality=90,optimize=True)
print(im.size,crop.size)
