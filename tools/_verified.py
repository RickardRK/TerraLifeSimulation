from PIL import Image, ImageOps
import numpy as np
im=Image.open(r'C:\Users\DONG_\.dsh\attachments\v1\objects\2d\2da1df9012c142a12ba57f7efbc29f4e205a4005d2dd881cd08c555e9e0e920c').convert('RGB')
g=np.array(ImageOps.grayscale(im))
alpha=np.clip(255-g,0,255).astype('uint8')
rgba=np.zeros((g.shape[0],g.shape[1],4),dtype='uint8')
rgba[...,3]=alpha
Image.fromarray(rgba,'RGBA').save(r'G:\dsh文本工作区\TerraLifeSimulation\assets\style5\verified.png')
print(im.size)
