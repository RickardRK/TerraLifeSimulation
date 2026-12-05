from PIL import Image, ImageOps, ImageEnhance
import numpy as np
im=Image.open(r'C:\Users\DONG_\.dsh\attachments\v1\objects\6a\6afff842135e251795570c23bce11eed0a338a1c187f495e0afcda0f08991850').convert('RGB')
im=ImageOps.fit(im,(800,1000),method=Image.LANCZOS)
g=np.array(ImageOps.grayscale(im)).astype(np.float32)
# use luminance as transparency; dark parts become film, bright anatomy glows
a=np.clip((g-12)*1.15,0,220).astype('uint8')
rgb=np.zeros((g.shape[0],g.shape[1],3),dtype=np.uint8)
# blue-cyan xray tint
rgb[...,0]=(g*0.38).clip(0,255)
rgb[...,1]=(g*0.72).clip(0,255)
rgb[...,2]=(g*0.95).clip(0,255)
rgba=np.dstack([rgb,a])
Image.fromarray(rgba,'RGBA').save(r'G:\dsh文本工作区\TerraLifeSimulation\assets\style7\xray-film.png')
print('ok')
