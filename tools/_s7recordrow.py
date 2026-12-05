from PIL import Image
im=Image.open(r'G:\dsh文本工作区\TerraLifeSimulation\docs\dossier-previews\exports\person-1-style-7.png').convert('RGBA')
box=(520,900,1020,1080)
im.crop(box).resize(((box[2]-box[0])*2,(box[3]-box[1])*2),Image.LANCZOS).save(r'G:\dsh文本工作区\TerraLifeSimulation\docs\dossier-previews\style7-recordrow.png')
