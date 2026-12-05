from PIL import Image
im=Image.open(r'G:\dsh文本工作区\TerraLifeSimulation\docs\dossier-previews\style7-foot-line.png').convert('RGBA')
# full screenshot is 1510x1800 crop; style footer likely around x 900-1300 y 1250-1450
box=(850,1180,1350,1450)
im.crop(box).resize(((box[2]-box[0])*2,(box[3]-box[1])*2),Image.LANCZOS).save(r'G:\dsh文本工作区\TerraLifeSimulation\docs\dossier-previews\style7-footer-detail.png')
