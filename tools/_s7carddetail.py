from PIL import Image
im=Image.open(r'G:\dsh文本工作区\TerraLifeSimulation\docs\dossier-previews\exports\person-1-style-7.png').convert('RGBA')
# card region approximate: x 520-1000, y 700-1500 in 1240x1680
box=(500,680,1010,1510)
im.crop(box).resize(((box[2]-box[0])*2,(box[3]-box[1])*2),Image.LANCZOS).save(r'G:\dsh文本工作区\TerraLifeSimulation\docs\dossier-previews\style7-card-detail.png')
print(im.size)
