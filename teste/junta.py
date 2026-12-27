import sys
from PIL import Image
n=sys.argv[1]; k=int(sys.argv[2]); esc=float(sys.argv[3]) if len(sys.argv)>3 else 1
l=[Image.open(f'fotos/{n}{i}.jpg') for i in range(k)]
l=[i.resize((int(i.width*esc),int(i.height*esc))) for i in l]
por=int(sys.argv[4]) if len(sys.argv)>4 else k
lin=(k+por-1)//por
w=max(i.width for i in l)*por; h=max(i.height for i in l)
o=Image.new('RGB',(w,h*lin))
for j,i in enumerate(l): o.paste(i,((j%por)*max(q.width for q in l),(j//por)*h))
o.save('fotos/junto.jpg',quality=82); print(o.size)
