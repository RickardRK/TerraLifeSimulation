from PIL import Image
im=Image.open(r'G:\dsh文本工作区\TerraLifeSimulation\docs\dossier-previews\style7-export.png')
print(im.mode, im.size, im.getbbox())
print('alpha extrema', im.getchannel('A').getextrema())
from PIL import ImageDraw
bg=Image.new('RGBA',im.size,(40,44,48,255)); bg.alpha_composite(im.convert('RGBA'))
bg.convert('RGB').save(r'G:\dsh文本工作区\TerraLifeSimulation\docs\dossier-previews\style7-export-view.png')
