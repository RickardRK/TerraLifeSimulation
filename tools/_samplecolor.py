from PIL import Image
from collections import Counter
im=Image.open(r'G:\dsh文本工作区\TerraLifeSimulation\assets\style6\container-photo-2.jpg').convert('RGB').resize((80,100))
px=list(im.getdata())
dark=[p for p in px if sum(p)/3<95]
print(len(dark))
print(Counter((r//8*8,g//8*8,b//8*8) for r,g,b in dark).most_common(8))
print(tuple(sum(c[i] for c in dark)//len(dark) for i in range(3)))
