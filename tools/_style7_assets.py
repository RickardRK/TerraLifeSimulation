from PIL import Image, ImageEnhance
im=Image.open(r'C:\Users\DONG_\.dsh\attachments\v1\objects\6b\6bdc0ca32b993bf0328c39c689189fcc2e99df41cf595818cb3ee6a052371d56').convert('RGB')
im.crop((43,72,185,258)).resize((426,558),Image.LANCZOS).save(r'G:\dsh文本工作区\TerraLifeSimulation\assets\style7\scan-main.jpg',quality=92)
im.crop((110,175,193,318)).resize((332,572),Image.LANCZOS).save(r'G:\dsh文本工作区\TerraLifeSimulation\assets\style7\scan-specimen.jpg',quality=92)
print(im.size)
