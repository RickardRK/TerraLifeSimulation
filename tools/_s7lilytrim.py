from PIL import Image
im=Image.open(r'G:\dsh文本工作区\TerraLifeSimulation\assets\style7\lilies.png').convert('RGBA')
a=im.getchannel('A')
m=a.point(lambda v:255 if v>16 else 0)
bbox=m.getbbox()
print('bbox',bbox,'size',im.size)
if bbox: im=im.crop(bbox)
im.save(r'G:\dsh文本工作区\TerraLifeSimulation\assets\style7\lilies-trim.png')
print('trim',im.size)
