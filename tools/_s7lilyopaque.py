from PIL import Image
im=Image.open(r'G:\dsh文本工作区\TerraLifeSimulation\assets\style7\lilies.png').convert('RGBA')
w,h=im.size
bg=Image.new('RGBA',(w,h),(10,24,30,255)); bg.alpha_composite(im)
bg.convert('RGB').save(r'G:\dsh文本工作区\TerraLifeSimulation\assets\style7\lilies-opaque.jpg',quality=92)
print(bg.size)
