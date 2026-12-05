from PIL import Image
im=Image.open(r'G:\dsh文本工作区\TerraLifeSimulation\docs\dossier-previews\style7-export-fixed.png').convert('RGBA')
print(im.size,im.getchannel('A').getextrema())
# full view on dark
bg=Image.new('RGBA',im.size,(38,42,46,255));bg.alpha_composite(im);bg.convert('RGB').save(r'G:\dsh文本工作区\TerraLifeSimulation\docs\dossier-previews\style7-export-fixed-view.png')
box=(500,620,1100,1600)
im.crop(box).resize(((box[2]-box[0])*2,(box[3]-box[1])*2),Image.LANCZOS).save(r'G:\dsh文本工作区\TerraLifeSimulation\docs\dossier-previews\style7-export-fixed-card.png')
