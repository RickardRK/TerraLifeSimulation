from PIL import Image
im=Image.open(r'G:\dsh文本工作区\TerraLifeSimulation\assets\style5\verified.png').convert('RGBA')
box=im.getbbox(); im=im.crop(box)
w=1000; h=round(im.height*w/im.width)
im=im.resize((w,h),Image.LANCZOS)
canvas=Image.new('RGBA',(w+80,h+80),(228,216,193,255)); canvas.alpha_composite(im,(40,40))
canvas.convert('RGB').save(r'G:\dsh文本工作区\TerraLifeSimulation\docs\dossier-previews\verified-1000.png')
print(box,w,h)
