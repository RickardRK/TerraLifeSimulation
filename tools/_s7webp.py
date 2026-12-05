from PIL import Image
im=Image.open(r'G:\dsh文本工作区\TerraLifeSimulation\assets\style7\xray-film.png').convert('RGBA')
im.save(r'G:\dsh文本工作区\TerraLifeSimulation\assets\style7\xray-film.webp','WEBP',quality=86,method=6)
print('ok')
