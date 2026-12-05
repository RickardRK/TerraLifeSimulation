from PIL import Image, ImageEnhance
im=Image.open(r'C:\Users\DONG_\.dsh\attachments\v1\objects\6b\6bdc0ca32b993bf0328c39c689189fcc2e99df41cf595818cb3ee6a052371d56').convert('RGB')
# central torso, below the black label
im.crop((46,108,142,260)).resize((384,608),Image.LANCZOS).save(r'G:\dsh文本工作区\TerraLifeSimulation\assets\style7\scan-main2.jpg',quality=92)
im.crop((55,240,190,335)).resize((540,380),Image.LANCZOS).save(r'G:\dsh文本工作区\TerraLifeSimulation\assets\style7\scan-wide.jpg',quality=92)
print('ok')
