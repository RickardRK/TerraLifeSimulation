from PIL import Image, ImageOps
for src,dst in [(r'C:\Users\DONG_\.dsh\attachments\v1\objects\2c\2cb2777599dac1ff1a39d8d55c9809af06dcd7b1845c67d7d54f1a687226db35',r'G:\dsh文本工作区\TerraLifeSimulation\assets\style7\syringe.jpg'),(r'C:\Users\DONG_\.dsh\attachments\v1\objects\84\84e56ebe53e70c62c77124b1197bb68dab2eb00ac3103bfdfe952b402737a513',r'G:\dsh文本工作区\TerraLifeSimulation\assets\style7\blister.jpg')]:
 im=Image.open(src).convert('RGB')
 # trim near-white border
 g=ImageOps.grayscale(im)
 mask=g.point(lambda v: 255 if v<245 else 0)
 bbox=mask.getbbox()
 if bbox: im=im.crop(bbox)
 im.save(dst,quality=92)
 print(dst,im.size)
