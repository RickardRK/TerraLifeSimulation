from PIL import Image
im=Image.open(r'G:\dsh文本工作区\TerraLifeSimulation\assets\style7\scan-specimen.jpg').convert('RGB')
im.crop((70,0,332,500)).resize((262,500),Image.LANCZOS).save(r'G:\dsh文本工作区\TerraLifeSimulation\assets\style7\scan-specimen-clean.jpg',quality=92)
print('ok')
