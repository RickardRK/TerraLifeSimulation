from PIL import Image
im=Image.open(r'C:\Users\DONG_\.dsh\attachments\v1\objects\dc\dcefb87fc17c6c2895abb376c65d2d418f54d919be323856054b0491257a51c5')
print(im.mode,im.getpixel((0,0)),im.getpixel((5,5)),im.getpixel((100,100)))
