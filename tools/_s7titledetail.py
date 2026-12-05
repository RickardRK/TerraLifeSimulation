from PIL import Image
im=Image.open(r'G:\dsh文本工作区\TerraLifeSimulation\docs\dossier-previews\style7-foot-visible.png').convert('RGBA')
# title area
box=(250,70,950,240)
im.crop(box).resize(((box[2]-box[0])*2,(box[3]-box[1])*2),Image.LANCZOS).save(r'G:\dsh文本工作区\TerraLifeSimulation\docs\dossier-previews\style7-title-detail.png')
