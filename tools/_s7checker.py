from PIL import Image
im=Image.open(r'G:\dsh文本工作区\TerraLifeSimulation\docs\dossier-previews\style7-export2.png').convert('RGBA')
w,h=im.size
bg=Image.new('RGBA',(w,h),(255,255,255,255))
sq=40
from PIL import ImageDraw
d=ImageDraw.Draw(bg)
for y in range(0,h,sq):
 for x in range(0,w,sq):
  if ((x//sq)+(y//sq))%2: d.rectangle([x,y,x+sq-1,y+sq-1],fill=(190,194,198,255))
bg.alpha_composite(im)
bg.convert('RGB').save(r'G:\dsh文本工作区\TerraLifeSimulation\docs\dossier-previews\style7-export-checker.png')
print(im.size, im.getchannel('A').getbbox())
