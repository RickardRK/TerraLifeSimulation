from PIL import Image
import numpy as np
im=Image.open(r'C:\Users\DONG_\.dsh\attachments\v1\objects\6b\6bdc0ca32b993bf0328c39c689189fcc2e99df41cf595818cb3ee6a052371d56').convert('RGB'); a=np.array(im); h,w,_=a.shape
r,g,b=[a[...,i].astype(int) for i in range(3)]
bright=(r+g+b)/3
blue=(b>r+12)&(b>g+3)&(b>45)
light=(bright>135)&(~blue)
# remove border white background: focus crop area
def bbox(mask):
 ys,xs=np.where(mask)
 if len(xs)==0:return None
 return (xs.min(),ys.min(),xs.max()+1,ys.max()+1)
print('size',w,h)
print('light',bbox(light))
print('blue',bbox(blue))
# paper: light mask in central region x>20,y>0
paper=light.copy(); paper[:5,:]=0; paper[-6:,:]=0; paper[:,:18]=0
print('paper',bbox(paper))
# blue stronger
strong=(b>r+20)&(b>g+8)&(b>55)
print('blue strong',bbox(strong))
# dark xray body
dark=(bright<120)
print('dark',bbox(dark))
