from PIL import Image
for f in ['style4-final.png','style5-calm2.png','style6-sample1.png']:
 p=r'G:\dsh文本工作区\TerraLifeSimulation\docs\dossier-previews\'+f
 try: print(f,Image.open(p).size)
 except Exception as e: print(e)
