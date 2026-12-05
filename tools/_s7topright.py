from PIL import Image
im=Image.open(r'G:\dsh文本工作区\TerraLifeSimulation\docs\dossier-previews\exports\person-1-style-7.png').convert('RGBA')
# top-right card region
box=(700,560,1050,900)
im.crop(box).resize(((box[2]-box[0])*3,(box[3]-box[1])*3),Image.LANCZOS).save(r'G:\dsh文本工作区\TerraLifeSimulation\docs\dossier-previews\style7-card-topright.png')
