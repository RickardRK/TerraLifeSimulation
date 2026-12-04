from PIL import Image, ImageDraw
import os
d='docs/dossier-preview'
files=[f'style-{i}.png' for i in range(1,8)]
trims=[]
for f in files:
    im=Image.open(os.path.join(d,f)).convert('RGB')
    # find non-background bbox
    px=im.load(); w,h=im.size
    left,top,right,bottom=w,h,0,0
    for y in range(h):
        for x in range(w):
            r,g,b=px[x,y]
            if r+g+b>45:
                if x<left:left=x
                if x>right:right=x
                if y<top:top=y
                if y>bottom:bottom=y
    # include preview badge and margin
    box=(max(0,left-20),max(0,top-20),min(w,right+20),min(h,bottom+24))
    trims.append(im.crop(box))
# contact sheet 2 columns, scale to 780 width
cols=2; gap=28; margin=24; label_h=22
scaled=[]
for i,im in enumerate(trims):
    ratio=780/im.width
    scaled.append(im.resize((780,int(im.height*ratio)),Image.Resampling.LANCZOS))
row_heights=[]
for i in range(0,len(scaled),cols):
    row_heights.append(max(im.height for im in scaled[i:i+cols]))
W=margin*2+cols*780+(cols-1)*gap
H=margin*2+sum(row_heights)+len(row_heights)*label_h+(len(row_heights)-1)*gap
sheet=Image.new('RGB',(W,H),(6,8,10)); draw=ImageDraw.Draw(sheet)
y=margin
for r,h in enumerate(row_heights):
    for c in range(cols):
        idx=r*cols+c
        if idx>=len(scaled): continue
        x=margin+c*(780+gap)
        draw.text((x,y),f'STYLE {idx+1} / 7',fill=(57,255,116))
        sheet.paste(scaled[idx],(x,y+label_h))
    y+=label_h+h+gap
sheet.save(os.path.join(d,'overview.jpg'),quality=88)
for i,im in enumerate(trims):
    im.save(os.path.join(d,f'style-{i+1}-trimmed.png'))
print('overview',sheet.size)
