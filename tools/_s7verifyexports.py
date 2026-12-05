from PIL import Image
import os
base=r'G:\dsh文本工作区\TerraLifeSimulation\docs\dossier-previews\exports'
for f in sorted(os.listdir(base)):
 if not f.endswith('.png'): continue
 im=Image.open(os.path.join(base,f))
 print(f, im.mode, im.size, im.getchannel('A').getextrema())
