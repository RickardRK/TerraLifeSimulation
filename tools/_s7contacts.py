from PIL import Image, ImageDraw, ImageFont
import os
base=r'G:\dsh文本工作区\TerraLifeSimulation\docs\dossier-previews\exports'
people=[1,2]
styles=list(range(1,8))
cell_w,cell_h=280,379
gap=12
label_h=24
W=gap+(cell_w+gap)*7
H=gap+(cell_h+label_h+gap)*2
sheet=Image.new('RGBA',(W,H),(18,21,24,255))
d=ImageDraw.Draw(sheet)
try:
 font=ImageFont.truetype(r'C:\Windows\Fonts\arial.ttf',14)
 small=ImageFont.truetype(r'C:\Windows\Fonts\arial.ttf',12)
except:
 font=ImageFont.load_default(); small=font
for ri,p in enumerate(people):
 y=gap+ri*(cell_h+label_h+gap)
 for ci,s in enumerate(styles):
  x=gap+ci*(cell_w+gap)
  im=Image.open(os.path.join(base,f'person-{p}-style-{s}.png')).convert('RGBA')
  im.thumbnail((cell_w,cell_h),Image.LANCZOS)
  # checker background
  tile=16
  bg=Image.new('RGBA',(cell_w,cell_h),(255,255,255,255))
  dd=ImageDraw.Draw(bg)
  for yy in range(0,cell_h,tile):
   for xx in range(0,cell_w,tile):
    if ((xx//tile)+(yy//tile))%2: dd.rectangle([xx,yy,xx+tile-1,yy+tile-1],fill=(190,194,198,255))
  ox=(cell_w-im.width)//2; oy=(cell_h-im.height)//2
  bg.alpha_composite(im,(ox,oy))
  sheet.alpha_composite(bg,(x,y))
  d.text((x,y+cell_h+4),f'P{p} / STYLE {s}',font=font,fill=(235,238,240,255))
sheet.convert('RGB').save(base+r'\contact-sheet.png',quality=92)
print('sheet',sheet.size)
