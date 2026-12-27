# leva tudo para o jogo e faz a tabela som.json. python3 leva.py
import json, os, shutil, glob, subprocess
from scipy.fft import next_fast_len
import temas, ambiente
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../site/som/'); shutil.rmtree(D,ignore_errors=True); os.makedirs(D); t={'mus':{},'amb':{},'efe':json.load(open('efeitos/efeitos.json'))}
for n,M1 in temas.MUS.items():
    raiz,bpm,comp,modo=temas.T[n]; e=30/bpm*44100; n9=sum(len(temas.m(temas.A[n] if p['mel']=='A' else temas.BB[n])) for p in M1['partes']); L=next_fast_len(round(n9*e),real=True); f=f'musica/{n}.mp3'; shutil.copy(f,D+f'm_{n}.mp3'); l=0
    if M1.get('luta'): shutil.copy(f'musica/{n}_l.mp3',D+f'm_{n}_l.mp3'); l=1
    t['mus'][n]=[round(L/44100,6),l]; d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout); assert abs(d-L/44100-.4)<.12,(n,d,L/44100)
for f in glob.glob('ambiente/*.mp3'): n=os.path.basename(f)[:-4]; shutil.copy(f,D+f'a_{n}.mp3'); t['amb'][n]=round(ambiente.L/44100,6)
shutil.copy('efeitos/efeitos.mp3',D+'efeitos.mp3'); json.dump(t,open(D+'som.json','w'),separators=(',',':')); s=sum(os.path.getsize(D+x) for x in os.listdir(D)); print(len(os.listdir(D)),'ficheiros','%.1f MB'%(s/1e6))
