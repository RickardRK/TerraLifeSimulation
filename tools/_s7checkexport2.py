from PIL import Image
im=Image.open(r'G:\dsh文本工作区\TerraLifeSimulation\docs\dossier-previews\style7-export2.png')
print(im.mode, im.size, im.getbbox())
print('alpha', im.getchannel('A').getextrema())
bg=Image.new('RGBA',im.size,(38,42,46,255)); bg.alpha_composite(im.convert('RGBA')); bg.convert('RGB').save(r'G:\dsh文本工作区\TerraLifeSimulation\docs\dossier-previews\style7-export2-view.png')
