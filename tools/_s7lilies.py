from PIL import Image, ImageDraw
im=Image.open(r'C:\Users\DONG_\.dsh\attachments\v1\objects\dc\dcefb87fc17c6c2895abb376c65d2d418f54d919be323856054b0491257a51c5').convert('RGBA')
# remove connected white background from corners
from collections import deque
import numpy as np
a=np.array(im)
h,w,_=a.shape
rgb=a[...,:3].astype(int)
near=(rgb.min(axis=2)>235)
seen=np.zeros((h,w),bool)
q=deque()
for x,y in [(0,0),(w-1,0),(0,h-1),(w-1,h-1)]:
    if near[y,x] and not seen[y,x]: q.append((x,y)); seen[y,x]=True
while q:
    x,y=q.popleft()
    for nx,ny in ((x+1,y),(x-1,y),(x,y+1),(x,y-1)):
        if 0<=nx<w and 0<=ny<h and near[ny,nx] and not seen[ny,nx]:
            seen[ny,nx]=True; q.append((nx,ny))
a[...,3]=np.where(seen,0,255).astype('uint8')
out=Image.fromarray(a,'RGBA')
bbox=out.getbbox(); out=out.crop(bbox)
out.save(r'G:\dsh文本工作区\TerraLifeSimulation\assets\style7\lilies.png')
print(out.size)
