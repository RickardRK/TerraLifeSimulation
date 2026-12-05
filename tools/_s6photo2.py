from PIL import Image, ImageEnhance
im=Image.open(r'C:\Users\DONG_\.dsh\attachments\v1\objects\f7\f7feaff3b0d41b80b922f497069120721c1563dc583a12cac4e4d2d7338a85a6').convert('RGB')
im=ImageEnhance.Contrast(im).enhance(1.08)
im=ImageEnhance.Color(im).enhance(.8)
im.save(r'G:\dsh文本工作区\TerraLifeSimulation\assets\style6\container-photo-2.jpg',quality=90,optimize=True)
print(im.size)
