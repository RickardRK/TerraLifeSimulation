from PIL import Image
import os
base=r'G:\dsh文本工作区\TerraLifeSimulation\docs\dossier-previews\exports'
rows=[]
for f in sorted(os.listdir(base)):
    if f.endswith('.png') and f.startswith('person-'):
        im=Image.open(os.path.join(base,f))
        rows.append(f+' | '+im.mode+' | '+str(im.size)+' | '+str(im.getchannel('A').getextrema()))
print(chr(10).join(rows))
