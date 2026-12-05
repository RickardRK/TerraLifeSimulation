from PIL import Image, ImageOps
import numpy as np
im=Image.open(r'C:\Users\DONG_\.dsh\attachments\v1\objects\40\405fda25401826dec02f7aa12024c1300432130b1fc0729439842de4bfc789be').convert('RGB')
g=np.array(ImageOps.grayscale(im))
alpha=np.clip(255-g,0,255).astype('uint8')
rgba=np.zeros((g.shape[0],g.shape[1],4),dtype='uint8')
rgba[...,3]=alpha
Image.fromarray(rgba,'RGBA').save(r'G:\dsh文本工作区\TerraLifeSimulation\assets\style5\fingerprint-row.png')
print(im.size)
