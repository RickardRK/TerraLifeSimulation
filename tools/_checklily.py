from PIL import Image
im=Image.open(r'G:\dsh文本工作区\TerraLifeSimulation\assets\style7\lilies.png')
print(im.mode,im.getextrema())
print(im.getpixel((0,0)))
