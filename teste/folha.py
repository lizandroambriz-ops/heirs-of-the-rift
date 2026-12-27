# python3 teste/folha.py /tmp/p3d "x_" inicio quantos largura porLinha : folha de contacto por ordem de data
import sys, os, glob
from PIL import Image, ImageDraw
d, pre, ini, n, w, pl = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), int(sys.argv[5]), int(sys.argv[6])
l = sorted(glob.glob(f'{d}/{pre}*.png'), key=os.path.getmtime)[ini:ini + n]; ims = []
for f in l:
    try: im = Image.open(f).convert('RGB')
    except Exception: continue
    h = int(im.height * w / im.width); im = im.resize((w, h)); ImageDraw.Draw(im).text((3, h - 12), os.path.basename(f)[len(pre):-4][:34], fill=(255, 255, 0)); ims.append(im)
if ims:
    H = max(i.height for i in ims); o = Image.new('RGB', (w * pl, H * ((len(ims) + pl - 1) // pl)))
    for k, im in enumerate(ims): o.paste(im, (w * (k % pl), H * (k // pl)))
    o.save('fotos/junto.jpg', quality=78); print(len(ims), o.size)
