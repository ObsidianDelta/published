import sys;from PIL import Image
# sheet.py out.jpg cols width files...
o,c,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);f=sys.argv[4:];ims=[Image.open(x) for x in f];h=int(w*ims[0].height/ims[0].width);W=Image.new('RGB',(w*c,h*((len(f)+c-1)//c)))
for i,im in enumerate(ims):W.paste(im.resize((w,h)),(i%c*w,i//c*h))
W.save(o,quality=86)
