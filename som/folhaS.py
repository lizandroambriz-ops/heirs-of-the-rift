# folha de espetrogramas: python3 folhaS.py som.mp3 saida.png [json de efeitos] [nomes...]
import sys, json, subprocess, numpy as np
from PIL import Image, ImageDraw
SR=44100
def le(f): r=subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True); return np.frombuffer(r.stdout,np.float32)
def esp(x,w,h,fmax=16000):
    N=2048; H=max(64,(len(x))//w or 64); x=np.concatenate([np.zeros(N//2),x,np.zeros(N)]); win=np.hanning(N); S=np.array([np.abs(np.fft.rfft(x[i*H:i*H+N]*win)) for i in range(min(w,(len(x)-N)//H))]).T; f=np.fft.rfftfreq(N,1/SR); ys=np.geomspace(40,fmax,h); idx=np.searchsorted(f,ys); L=20*np.log10(S[np.clip(idx,0,len(f)-1)]+1e-4); L=np.clip((L+38)/62,0,1); o=np.zeros((h,w,3),np.uint8); a=L[::-1]; c=np.stack([np.clip(a*2.2-.5,0,1),np.clip(a*1.8-.9,0,1)**1.2,np.clip(.25+a*1.1-np.clip(a*2-1.2,0,1),0,1)*a**.5],-1); o[:,:a.shape[1]]=(c*255).astype(np.uint8); return o
if __name__=='__main__':
    x=le(sys.argv[1])
    if len(sys.argv)>3 and sys.argv[3].endswith('.json'):
        T=json.load(open(sys.argv[3])); ns=sys.argv[4:] or list(T); w,h,c=190,150,12; r=-(-len(ns)//c); im=Image.new('RGB',(w*c,(h+16)*r),(20,20,24)); d=ImageDraw.Draw(im)
        # acerta pelo sinal do começo
        a=int(np.argmax(np.abs(x)>.3)); des=a/SR-.151
        for i,n in enumerate(ns): p,du=T[n][0]; s=x[int((p+des)*SR):int((p+des+du)*SR)]; im.paste(Image.fromarray(esp(s,w-6,h)),((i%c)*w,(i//c)*(h+16)+14)); d.text(((i%c)*w+3,(i//c)*(h+16)+1),f'{n} {du:.2f}s',fill=(255,255,255))
        im.save(sys.argv[2]); print('desvio do começo %.4f s'%des,im.size)
    else: Image.fromarray(esp(x,1800,420)).save(sys.argv[2])
