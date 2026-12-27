# As músicas: cada lugar tem a sua melodia (as mesmas do jogo, mais uma parte nova) e a sua orquestra. python3 temas.py nome...
import numpy as np, sys, os, json, time
from orquestra import *
from teoria import *
from scipy.fft import next_fast_len
_=None
def m(s): return [None if x=='_' else int(x) for x in s.split()]
A={ # as melodias do jogo
'capa':'0 _ _ 4 _ 3 2 _ 1 _ 0 _ -1 _ _ 2 _ 1 0 _ _ _ _ _ 4 _ _ 6 _ 5 4 _ 2 _ 3 _ 2 _ 1 -1 _ 1 0 _ _ _ _ _',
'vila':'4 _ 2 _ 3 4 5 _ 4 _ 2 _ 3 _ 1 _ 2 3 2 _ 0 _ _ _ 4 _ 2 _ 3 4 6 _ 5 _ 4 _ 3 _ 2 _ 1 -1 0 _ _ _ _ _',
'raizes':'0 _ 2 3 4 _ 3 2 0 _ -2 _ 0 _ _ _ 4 _ 5 6 7 _ 6 4 5 4 2 _ 3 _ _ _ 7 _ 6 _ 4 _ 5 4 2 _ 3 2 0 _ _ _ -2 _ 0 2 3 _ 2 0 1 _ -1 _ 0 _ _ _',
'gelo':'7 _ _ 4 _ _ 6 _ _ 3 _ _ 2 _ 4 _ 5 _ _ 2 _ _ 4 _ _ _ 1 _ 0 _ _ _ 7 _ _ 9 _ _ 8 _ _ 6 _ _ 4 _ 5 _ 6 _ _ 4 _ 2 _ _ 3 _ 1 _ 0 _ _ _',
'fogo':'0 0 3 _ 4 3 1 _ 0 0 3 _ 5 4 3 1 0 0 3 _ 4 3 1 _ -1 _ 1 _ 0 _ _ _ 7 7 6 _ 4 3 4 _ 5 5 4 _ 3 1 3 _ 0 0 3 _ 4 3 1 3 -1 _ 1 _ 0 _ _ _',
'final':'0 _ _ 1 _ _ 0 _ -1 _ _ 0 _ _ -3 _ 0 _ _ 1 _ 3 _ 1 0 _ _ _ 7 _ 6 _ 5 _ _ 4 _ _ 5 _ 4 _ _ 3 _ _ 1 _ 0 _ _ 1 _ 3 _ 5 4 _ 1 _ 0 _ _ _',
'luta':'0 _ 0 3 _ 0 4 3 0 _ 0 3 _ 5 4 3 0 _ 0 3 _ 0 4 3 1 _ 1 3 _ 1 0 _ 7 _ 7 6 _ 4 5 4 3 _ 4 3 _ 1 0 _ 7 _ 7 6 _ 4 5 7 8 _ 7 5 4 3 1 _',
'mar':'4 _ 5 4 _ 2 0 _ _ 2 _ 4 5 _ 7 5 _ 4 2 _ _ _ _ _ 7 _ 9 7 _ 5 4 _ _ 5 _ 7 6 _ 4 2 _ 1 0 _ _ _ _ _',
'tempestade':'0 _ 0 4 _ 3 _ 0 5 _ 4 _ 3 _ 1 _ 0 _ 0 4 _ 3 _ 5 6 _ 5 4 3 _ _ _ 7 _ 7 8 _ 7 _ 4 5 _ 6 _ 4 _ 3 _ 5 4 3 1 _ 3 _ 4 0 _ -1 _ 0 _ _ _',
'coracao':'0 _ 1 _ 4 _ 3 _ 1 _ 0 _ -1 _ _ _ 0 _ 1 _ 4 _ 6 _ 5 _ 4 _ 3 _ 1 _ 7 _ 8 _ 6 _ 4 _ 5 _ 3 _ 4 _ 1 _ 0 1 3 4 6 4 3 1 0 _ -1 _ 0 _ _ _',
'triste':'4 _ _ 3 _ 2 1 _ _ _ _ _ 2 _ _ 1 _ 0 -1 _ _ _ _ _ 0 _ _ 2 _ 4 5 _ _ 4 _ 2 3 _ 1 _ _ -1 0 _ _ _ _ _',
'torre':'0 _ 4 _ 7 _ 6 4 5 _ _ 4 2 _ _ _ 3 _ 5 _ 7 _ 8 7 6 _ 4 _ 5 _ _ _ 9 _ 7 _ 8 7 6 _ 7 _ 5 _ 4 _ 2 _ 3 4 5 _ 4 2 1 _ 2 _ -1 _ 0 _ _ _',
'enigma':'0 _ 4 _ 2 _ 7 _ 6 _ 4 _ 5 _ _ _ 3 _ 5 _ 4 _ 2 _ 1 _ 2 _ 0 _ _ _ 4 _ 7 _ 9 _ 8 _ 7 _ 5 _ 6 _ _ _ 5 _ 4 _ 2 _ 3 _ 1 _ -1 _ 0 _ _ _',
'multidao':'0 _ 0 _ 4 _ 3 4 0 _ 0 _ 5 4 3 1 2 _ 2 _ 6 _ 5 4 3 _ 4 _ 0 _ _ _ 7 _ 7 6 7 _ 9 _ 8 7 6 _ 4 _ 6 _ 5 _ 5 4 3 _ 5 4 2 3 1 2 0 _ _ _',
'academia':'0 _ 2 4 _ 4 5 4 2 _ 4 _ 1 _ _ _ 2 _ 4 6 _ 6 7 6 4 _ 5 _ 2 _ _ _ 7 _ 6 4 _ 4 5 6 5 _ 4 _ 2 _ _ _ 4 _ 2 1 _ 1 2 4 0 _ _ 1 0 _ _ _',
'torneio':'0 _ 0 0 4 _ _ _ 2 _ 2 2 5 _ _ _ 4 _ 4 5 7 _ 6 4 5 _ _ _ 4 _ _ _ 7 _ 7 7 9 _ 8 7 6 _ 4 _ 5 _ _ _ 4 3 2 _ 4 3 1 _ 0 _ 0 _ 0 _ _ _',
'festa':'0 2 4 7 4 2 3 5 7 9 7 5 4 2 4 6 4 2 1 3 1 0 _ _ 7 6 7 9 7 4 5 4 5 7 5 3 4 2 0 1 2 3 2 1 -1 0 _ _',
'voo':'4 _ _ 5 _ 6 8 _ _ 7 _ _ 4 _ _ 5 _ 6 9 _ _ _ _ _ 8 _ _ 7 _ 5 6 _ _ 4 _ _ 5 _ 4 2 _ 3 1 _ _ _ _ _ 4 _ _ 5 _ 6 8 _ _ 7 _ _ 9 _ _ 10 _ 9 11 _ _ _ _ _ 10 _ _ 9 _ 7 8 _ _ 6 _ _ 7 _ 5 6 _ 4 7 _ _ _ _ _',
'vooChefe':'0 _ _ 0 _ _ 1 _ 2 _ _ _ 1 _ _ _ 0 _ _ 0 _ _ 1 _ 4 _ _ _ 3 _ 2 _ 5 _ _ 4 _ _ 2 _ 3 _ _ _ 1 _ _ _ 2 _ 1 _ 0 _ -1 _ 0 _ _ _ _ _ _ _' }
BB={ # a parte nova de cada uma
'capa':'7 _ _ _ 6 7 8 _ 7 _ 6 _ 5 _ _ 4 _ 5 6 _ _ _ _ _ 7 _ _ 9 _ 8 7 _ 6 _ 4 _ 5 _ 4 3 _ 1 4 _ _ _ _ _',
'vila':'7 _ _ 6 _ 4 5 _ _ 4 _ 2 4 _ 5 6 _ 5 4 _ _ _ _ _ 7 _ _ 8 _ 6 7 _ 5 _ 4 _ 3 _ 4 5 _ 3 4 _ _ _ _ _',
'raizes':'7 _ 7 _ 9 _ 8 7 6 _ _ _ 4 _ _ _ 5 _ 5 _ 7 _ 6 5 4 _ _ _ _ _ _ _ 3 _ 4 5 6 _ 5 3 4 _ 2 _ 0 _ _ _ 1 _ 2 3 4 _ 3 1 4 _ _ _ _ _ _ _',
'gelo':'4 _ _ _ 7 _ _ _ 9 _ _ 8 _ _ 7 _ 6 _ _ _ 8 _ _ _ 7 _ _ _ _ _ _ _ 5 _ _ _ 7 _ _ _ 6 _ _ 4 _ _ 2 _ 3 _ _ 5 _ _ 4 _ 4 _ _ _ _ _ _ _',
'fogo':'4 _ _ 5 6 _ _ _ 7 _ _ 6 4 _ _ _ 5 _ _ 6 7 _ _ _ 8 _ 7 _ 6 _ 4 _ 7 _ _ 8 9 _ _ _ 8 _ _ 7 6 _ _ _ 5 _ 4 _ 3 _ 1 _ 4 _ _ _ _ _ _ _',
'final':'7 _ _ _ 6 _ _ _ 5 _ _ _ 4 _ _ _ 6 _ _ 5 _ _ 3 _ 4 _ _ _ _ _ _ _ 7 _ _ _ 8 _ _ _ 9 _ _ 8 _ _ 6 _ 7 _ _ 5 _ _ 3 _ 4 _ 3 _ 1 _ _ _',
'luta':'4 _ _ _ 6 _ _ _ 7 _ _ 8 _ _ 6 _ 5 _ _ _ 7 _ _ _ 4 _ _ _ _ _ 4 5 6 _ _ _ 8 _ _ _ 9 _ _ 8 _ _ 7 _ 8 _ 7 _ 6 _ 5 _ 4 _ _ _ 4 4 4 _',
'mar':'9 _ _ 7 _ _ 8 _ 7 6 _ 4 5 _ _ 7 _ _ 6 _ _ _ _ _ 7 _ _ 5 _ _ 6 _ 5 4 _ 2 3 _ 4 5 _ 3 4 _ _ _ _ _',
'tempestade':'7 _ _ _ 4 _ _ _ 8 _ _ 7 _ _ 6 _ 5 _ _ _ 8 _ _ _ 7 _ _ _ _ _ _ _ 9 _ _ _ 7 _ _ _ 8 _ _ 6 _ _ 4 _ 5 _ 6 _ 7 _ 8 _ 4 _ _ _ _ _ _ _',
'coracao':'7 _ _ 6 4 _ _ _ 6 _ _ 5 3 _ _ _ 5 _ _ 4 2 _ _ _ 4 _ _ _ _ _ _ _ 7 _ _ 8 9 _ _ _ 8 _ _ 7 6 _ _ _ 5 _ 6 _ 5 _ 3 _ 4 _ _ _ _ _ _ _',
'triste':'7 _ _ 6 _ 5 4 _ _ _ _ _ 5 _ _ 4 _ 3 2 _ _ _ _ _ 4 _ _ 6 _ 7 8 _ _ 7 _ 5 6 _ 4 _ _ 3 4 _ _ _ _ _',
'torre':'7 _ _ _ 9 _ _ _ 8 _ _ 7 6 _ _ _ 5 _ _ _ 7 _ _ _ 6 _ _ _ 4 _ _ _ 5 _ _ 6 7 _ _ _ 8 _ _ 9 8 _ 6 _ 7 _ 5 _ 3 _ 5 _ 4 _ _ _ _ _ _ _',
'enigma':'2 _ _ 4 _ _ 6 _ 5 _ _ 4 _ _ 2 _ 3 _ _ 5 _ _ 7 _ 6 _ _ _ _ _ _ _ 7 _ _ 6 _ _ 4 _ 5 _ _ 3 _ _ 1 _ 2 _ 3 _ 4 _ 6 _ 4 _ _ _ _ _ _ _',
'multidao':'7 _ _ _ 7 _ 8 _ 9 _ _ _ 7 _ _ _ 8 _ _ _ 8 _ 7 _ 6 _ _ _ 4 _ _ _ 5 _ _ _ 5 _ 6 _ 7 _ _ _ 5 _ _ _ 4 _ 5 _ 6 _ 8 _ 7 _ _ _ 7 7 7 _',
'academia':'4 _ _ 5 6 _ _ _ 7 _ 6 _ 4 _ _ _ 5 _ _ 6 7 _ _ _ 8 _ 7 _ 6 _ _ _ 9 _ _ 8 7 _ _ _ 8 _ 6 _ 4 _ _ _ 5 _ 3 _ 4 _ 2 _ 4 _ _ _ _ _ _ _',
'torneio':'4 _ 4 _ 5 _ 6 _ 7 _ _ _ 4 _ _ _ 6 _ 6 _ 7 _ 8 _ 9 _ _ _ 7 _ _ _ 8 _ _ 7 6 _ _ _ 7 _ _ 5 4 _ _ _ 5 _ 5 4 3 _ 4 5 4 _ _ _ _ _ _ _',
'festa':'7 _ 7 9 _ 7 8 _ 6 4 _ _ 5 _ 5 7 _ 5 6 _ 4 2 _ _ 3 _ 3 5 _ 3 4 _ 2 0 _ _ 1 _ 2 3 _ 5 4 _ _ _ _ _',
'voo':'9 _ _ _ 7 _ 8 _ _ _ 4 _ 7 _ _ _ 5 _ 6 _ _ _ _ _ 5 _ _ 6 _ 7 8 _ _ 7 _ 5 4 _ _ 6 _ 8 7 _ _ _ _ _ 9 _ _ _ 7 _ 8 _ _ _ 4 _ 7 _ _ _ 5 _ 9 _ _ _ _ _ 10 _ _ 9 _ 8 9 _ _ 8 _ 7 6 _ _ 5 _ 6 8 _ _ _ _ _',
'vooChefe':'7 _ _ _ _ _ 6 _ 8 _ _ _ _ _ 7 _ 5 _ _ _ _ _ 4 _ 6 _ _ _ _ _ _ _ 7 _ _ _ _ _ 8 _ 9 _ _ _ _ _ 8 _ 7 _ _ 6 _ _ 5 _ 4 _ _ _ _ _ _ _' }
# raiz (midi da nota mais grave da escala do baixo), andamento, colcheias por compasso, modo
T={'capa':(50,84,6,'dorico'),'vila':(53,100,6,'dorico'),'raizes':(50,126,8,'dorico'),'gelo':(52,108,8,'dorico'),'fogo':(48,138,8,'dorico'),'final':(45,116,8,'eolio'),'luta':(49,152,8,'dorico'),'mar':(51,112,6,'mixo'),'tempestade':(47,142,8,'eolio'),'coracao':(46,132,8,'dorico'),'triste':(48,66,6,'eolio'),'torre':(47,122,8,'dorico'),'enigma':(55,92,8,'dorico'),'multidao':(50,164,8,'dorico'),'academia':(55,112,8,'maior'),'torneio':(51,128,8,'mixo'),'festa':(53,136,6,'mixo'),'voo':(50,138,6,'maior'),'vooChefe':(45,150,8,'eolio')}
FIX={'voo':[0,3,0,5,3,4,3,4,0,3,0,2,3,4,1,0],'voo_b':[5,4,3,2,3,1,4,0,5,4,3,0,1,5,4,4]}
# batidas: cada letra é uma semicolcheia; X forte, x médio, o fraco, - muito fraco
VEL={'X':1.0,'x':.8,'o':.6,'-':.42}
R={ 'afro6':{'congaB':'x.....o.....','congaM':'...x.o...x.o','congaT':'..o....-.o..','shaker':'x.o.o.x.o.o.','agogoA':'x.x.xx.x.x.x|............'},
 'leve6':{'shaker':'x.-.o.x.-.o.','frameM':'x.....x..-..'},
 'selva':{'congaB':'x.......x..x....','congaM':'...x..x.......x.','congaT':'..o...o.o.o...o.','tronco':'x..x..x...x.x...','shaker':'x-o-x-o-x-o-x-o-','frame':'X.......x.......'},
 'gelo':{'triang':'x...............|........o.......','guizos':'x...o...x...o...','shaker':'o.-.o.-.o.-.o.-.'},
 'fogo':{'gigante':'X.....x...x.....','tomB':'......x.x.....x.','tomA':'..........x.x.x.','darbA':'x..x..x.x..x..x.','darbB':'..o..o...oo..o..','bigorna':'....x.......x...','shaker':'x-o-x-o-x-o-x-o-'},
 'marcha':{'gigante':'X.......x.......','caixa':'....x.......x.oo','bomboF':'x.....x.x.......','timb':1},
 'guerra':{'gigante':'X..x..x.x..x..x.','giganteP':'....X.......X...','tenor':'..xx..xx..xx..xx','caixa':'....X..o....X.oo','shaker':'x-o-x-o-x-o-x-o-'},
 'mar6':{'congaB':'x.....x.....','congaM':'....o...x.o.','maraca':'x.o.o.x.o.o.','frame':'x...........','agogoB':'......o.....|............'},
 'trov':{'gigante':'X...x...X.x...x.','bombo':'X...............','tenor':'..x...x...xx..x.','caixa':'....x.......x...','pandeireta':'....o.......o...'},
 'bate':{'bomboF':'X.x.............','frame':'........o.......','shaker':'o...o...o...o...'},
 'bateF':{'bombo':'X.x.....X.x.....','tenor':'....x.o.....x.oo','shaker':'x-o-x-o-x-o-x-o-','tomB':'..........x...x.'},
 'torre':{'frame':'x.....x...x.....','congaT':'..o...o...o...o.','shaker':'x.o.x.o.x.o.x.o.','triang':'x...............|................'},
 'puzzle':{'claves':'x.....x.....x...','bloco':'....o.......o...','shaker':'o.-.o.-.o.-.o.-.','bongoM':'..-...o...-...oo'},
 'povo':{'gigante':'X..x..x.X.x...x.','caixa':'....X..o....X.oo','tomB':'..x...x...x...xx','palmas':'....x.......x...','shaker':'x-o-x-o-x-o-x-o-'},
 'escola':{'caixaF':'x...o.o.x...o.oo','triangM':'....o.......o...','pandeireta':'....x.......x...'},
 'torneio':{'caixa':'x..xx.x.x..xx.xx','bomboF':'X.......x.......','pandeireta':'....x.......x...','choque':'X...............|................|................|................'},
 'festa6':{'congaB':'x.....x...o.','congaM':'...x.x...x.x','congaT':'..o...-.o...','agogoA':'x.x.xx.x.x.x|............','agogoB':'............|.x.x..x.x.x.','palmas':'......x.....','shaker':'x.o.o.x.o.o.','cajonG':'x.....x.....','pandeireta':'......x.....'},
 'voo6':{'frame':'X.....x..x..','shaker':'x.o.o.x.o.o.','tomA':'........x.x.|............','pandeireta':'......o.....'},
 'voo6F':{'gigante':'X.....x.....','frame':'x..x..x..x.x','shaker':'x.o.o.x.o.o.','caixaF':'......x..o.o','tomB':'.........x.x','pandeireta':'......x.....'},
 # as camadas de luta (só se ouvem quando há inimigos)
 'L6':{'gigante':'X..x..X..x.x','tomB':'..x...x.x...','tomA':'....x.....x.','caixa':'......X..o.o','tenor':'.xx.xx.xx.xx','pandeireta':'......x.....'},
 'L8':{'gigante':'X..x..x.X..x..x.','giganteP':'....x.......x...','tenor':'..xx..xx..xx.xxx','caixa':'....X..o....X.oo','tomB':'......x.......x.','shaker':'x-x-x-x-x-x-x-x-'},
 'L8b':{'congaB':'x..x..x.x..x..x.','congaA':'..x..x.x..x..x.x','gigante':'X.......x.....x.','tomB':'..........x.x.x.','caixa':'....x..o....x.oo','darbA':'x..x..x...x.x.x.','shaker':'x-x-x-x-x-x-x-x-'} }
# cada parte: melodia, quem canta [(instrumento, oitavas, força)], acompanhamento...
def S(mel,lead,arp=None,pad=None,padq='sus',baixo=None,contra=None,bat=None,bg=0,terca=None,ost=None,ent=None,sai=None,dobra=None): return dict(mel=mel,lead=lead,arp=arp,pad=pad,padq=padq,baixo=baixo,contra=contra,bat=bat,bg=bg,terca=terca,ost=ost,ent=ent,sai=sai)
B6=[(0,'r',3),(3,'5',3)]; B6b=[(0,'r',2),(2,'r',1),(3,'5',2),(5,'8',1)]; B8=[(0,'r',3),(3,'5',1),(4,'r',2),(6,'5',2)]; B8l=[(0,'r',7)]; B6l=[(0,'r',6)]; B8g=[(i,'r' if i%4<3 else '8',1) for i in range(8)]; B8t=[(0,'r',2),(3,'r',1),(6,'5',1),(7,'8',1)]
a6=[0,2,3,4,3,2]; a6b=[0,3,2,4,3,2]; a8=[0,2,3,4,5,4,3,2]; a8b=[0,3,2,3,4,3,2,3]; a16=[0,1,2,3,4,3,2,1,0,1,2,3,5,4,3,2]; g8=[0,0,2,0,0,2,1,2]; g8b=[0,0,0,2,0,0,3,2]
MUS={
'vila':dict(sala=1.7,lufs=-19,partes=[
  S('A',[('kalimba',1,.8)],arp=('nyunga',a6,0,.55),pad=-9,baixo=('baixoP',B6,0,.7),bat='leve6',bg=-3,ent='marktree'),
  S('A',[('flautaB',1,.75),('kalimba',1,.6)],arp=('harpaF',a6b,0,.6),pad=-5,baixo=('baixoP',B6b,0,.75),bat='afro6',bg=-1.5,contra=('cellos',-1,.55)),
  S('B',[('violinos',0,.75),('flauta',1,.55)],arp=('marimba',a6,0,.6),pad=-2,baixo=('baixoP',B6b,0,.78),bat='afro6',contra=('trompa',-1,.55),ent='pratoC2'),
  S('A',[('kalimba',1,.8),('violinos',0,.6),('flautaB',1,.6)],arp=('harpaF',a6b,0,.62),pad=-3,baixo=('baixoP',B6b,0,.8),bat='afro6',contra=('cellos',-1,.6),terca=('kalimbaQ',1,.55))]),
'capa':dict(sala=2.8,lufs=-18,partes=[
  S('A',[('trompa',0,.65)],arp=('harpa',a6,0,.6),pad=-7,baixo=('baixoA',B6l,-1,.55),ent='marktree'),
  S('A',[('violinos',0,.72),('trompa',0,.6)],arp=('harpa',a6b,0,.65),pad=-3,baixo=('baixoA',B6l,-1,.65),bat='voo6',bg=-7,contra=('cellos',-1,.6),ent='pratoC4'),
  S('B',[('violinos',0,.85),('flauta',1,.6)],arp=('harpa',a6b,0,.7),pad=0,baixo=('cellosS',B6b,-1,.75),bat='voo6',bg=-3,contra=('trompa',-1,.7),ent='pratoC2',ost=('violasS',[0,2,1,0,2,1],0,.55)),
  S('A',[('trompa',0,.85),('violinos',0,.8),('trompete',0,.55)],arp=('harpa',a6b,0,.7),pad=0,baixo=('tuba',B6l,-1,.7),bat='voo6F',bg=-2,contra=('cellos',-1,.7),terca=('trombone',0,.55),ent='pratoC2',ost=('violasS',[0,2,1,0,2,1],0,.6),sai='calma')]),
'raizes':dict(sala=1.5,lufs=-18,luta='L8b',partes=[
  S('A',[('ocarina',0,.8)],arp=('balafon',a8b,-1,.55),pad=-10,baixo=('baixoP',B8t,-1,.75),bat='selva',bg=-4,ent='arvoreS'),
  S('A',[('marimba',0,.85),('ocarina',0,.7)],arp=('nyunga',a8,0,.55),pad=-7,baixo=('baixoP',B8t,-1,.8),bat='selva',bg=-1,contra=('clarinete',-1,.55)),
  S('B',[('flauta',0,.8),('clarinete',0,.6)],arp=('balafon',a8b,-1,.6),pad=-4,baixo=('fagoteS',B8t,-1,.75),bat='selva',bg=-1,contra=('cellos',-1,.6),ent='pratoC2'),
  S('A',[('ocarina',0,.85),('marimba',0,.8),('violinosP',0,.7)],arp=('nyunga',a8,0,.6),pad=-5,baixo=('baixoP',B8t,-1,.85),bat='selva',contra=('cellos',-1,.6),terca=('balafonD',0,.6))]),
'gelo':dict(sala=3.4,lufs=-19,luta='L8',partes=[
  S('A',[('carrilhao',1,.7)],arp=('harpa',a8,0,.5),pad=-8,padq='trem',baixo=('cellosP',B8l,-1,.6),ent='marktree'),
  S('A',[('glock',1,.6),('flauta',0,.7)],arp=('vibra',a8b,0,.55),pad=-5,padq='trem',baixo=('cellosP',B8,-1,.65),bat='gelo',contra=('copos',0,.6)),
  S('B',[('violino',0,.7)],arp=('harpa',a8,0,.6),pad=-2,baixo=('cellosP',B8,-1,.7),bat='gelo',contra=('trompa',-1,.5),ent='arvoreS'),
  S('A',[('carrilhao',1,.7),('violinos',0,.65),('glock',1,.5)],arp=('harpa',a8,0,.6),pad=-2,padq='trem',baixo=('cellosP',B8,-1,.7),bat='gelo',contra=('cellos',-1,.6))]),
'fogo':dict(sala=1.8,lufs=-17,luta='L8',partes=[
  S('A',[('tromboneS',0,.85)],ost=('cellosS',g8b,-1,.8),pad=-10,baixo=('tubaS',B8t,-1,.75),bat='fogo',bg=-4,ent='gongo'),
  S('A',[('trompeteS',0,.85),('tromboneS',-1,.8)],ost=('cellosS',g8b,-1,.85),pad=-6,baixo=('tubaS',B8t,-1,.8),bat='fogo',bg=-1),
  S('B',[('trompa',0,.9),('violinos',0,.8)],ost=('violasS',g8,0,.8),pad=-3,baixo=('cellosS',B8g,-1,.8),bat='fogo',contra=('trombone',-1,.65),ent='pratoC2'),
  S('A',[('trompeteS',0,.95),('violinosS',0,.95),('tromboneS',-1,.9)],ost=('cellosS',g8b,-1,.9),pad=-4,baixo=('tubaS',B8t,-1,.85),bat='fogo',terca=('trompaS',0,.8),ent='pratoC2')]),
'final':dict(sala=3.0,lufs=-18,luta='L8',partes=[
  S('A',[('trombone',0,.65),('fagote',0,.6)],arp=('harpa',a8b,0,.5),pad=-8,padq='trem',baixo=('tuba',B8l,-1,.6),bat='marcha',bg=-7,ent='gongo'),
  S('A',[('trompa',1,.75),('clarinete',1,.6)],ost=('cellosS',g8,0,.7),pad=-4,padq='trem',baixo=('tuba',B8l,-1,.65),bat='marcha',bg=-3),
  S('B',[('violinos',0,.85),('sinosT',0,.6)],ost=('violasS',a8b,0,.65),pad=-1,baixo=('baixoA',B8l,0,.75),bat='marcha',bg=-1,contra=('trombone',0,.65),ent='pratoC4'),
  S('A',[('trompa',1,.9),('violinos',1,.8),('trombone',0,.8)],ost=('cellosS',g8,0,.8),pad=-1,baixo=('tuba',B8l,-1,.8),bat='marcha',contra=('violas',0,.65),ent='pratoC2')]),
'luta':dict(sala=1.7,lufs=-15.5,partes=[
  S('A',[('trompaS',0,.95),('violasS',0,.85)],ost=('cellosS',g8b,-1,.9),pad=-9,baixo=('tubaS',B8t,-1,.85),bat='guerra',bg=-2,ent='choque'),
  S('A',[('trompeteS',0,.95),('violinosS',0,.95)],ost=('cellosS',g8b,-1,.95),pad=-5,baixo=('tubaS',B8t,-1,.9),bat='guerra',terca=('tromboneS',0,.8)),
  S('B',[('trompa',0,.95),('violinos',0,.9)],ost=('violasS',a8b,0,.9),pad=-1,baixo=('cellosS',B8g,-1,.95),bat='guerra',contra=('trombone',-1,.75),ent='pratoC2'),
  S('A',[('violinos',1,.9),('trompeteS',0,1),('trompaS',0,.95)],ost=('cellosS',g8b,-1,1),pad=-2,baixo=('tubaS',B8g,-1,.9),bat='guerra',bg=1,terca=('tromboneS',0,.9),ent='pratoC2')]),
'mar':dict(sala=2.0,lufs=-19,luta='L6',partes=[
  S('A',[('ocarina',0,.75)],arp=('harpa',a6,0,.55),pad=-7,baixo=('baixoP',B6,-1,.7),bat='mar6',bg=-4,ent='mar'),
  S('A',[('flauta',0,.78),('marimba',0,.6)],arp=('harpaF',a6b,0,.6),pad=-4,baixo=('baixoP',B6b,-1,.75),bat='mar6',bg=-1,contra=('cellos',-1,.55)),
  S('B',[('violinos',0,.78),('oboe',0,.65)],arp=('harpa',a6b,0,.65),pad=-1,baixo=('baixoP',B6b,-1,.78),bat='mar6',contra=('trompa',-1,.6),ent='mar'),
  S('A',[('flauta',0,.8),('violinos',0,.65),('kalimba',1,.6)],arp=('harpaF',a6b,0,.65),pad=-2,baixo=('baixoP',B6b,-1,.8),bat='mar6',contra=('cellos',-1,.62),terca=('clarinete',0,.55))]),
'tempestade':dict(sala=2.4,lufs=-17,luta='L8',partes=[
  S('A',[('cellos',0,.8),('violas',0,.7)],ost=('violinosS',a8b,0,.6),pad=-9,padq='trem',baixo=('timbales',B8l,0,.75),bat='trov',bg=-5,ent='rufo'),
  S('A',[('trompa',0,.85),('violinos',0,.75)],ost=('violasS',a8b,0,.75),pad=-4,padq='trem',baixo=('cellosS',B8t,0,.8),bat='trov',bg=-1),
  S('B',[('violinos',0,.9),('trompete',0,.65)],ost=('violasS',g8,0,.8),pad=0,baixo=('cellosS',B8g,0,.8),bat='trov',contra=('trombone',0,.7),ent='pratoC2'),
  S('A',[('trompa',0,.95),('violinos',1,.85),('trompete',0,.7)],ost=('violinosS',a8b,0,.75),pad=-1,baixo=('tubaS',B8t,0,.85),bat='trov',contra=('cellos',-1,.75),terca=('trombone',0,.65),ent='rufo')]),
'coracao':dict(sala=2.8,lufs=-18,luta='L8',partes=[
  S('A',[('violino',0,.75)],arp=('vibra',a8b,0,.5),pad=-7,padq='trem',baixo=('baixoP',B8l,0,.7),bat='bate',ent='bomboR'),
  S('A',[('violinos',0,.78),('oboe',0,.6)],arp=('harpa',a8,0,.6),pad=-4,baixo=('cellosS',B8t,0,.75),bat='bate',contra=('trompa',0,.6)),
  S('B',[('violinos',0,.88),('trompa',0,.7)],ost=('violasS',a8b,0,.7),arp=('harpa',a8,0,.6),pad=0,baixo=('cellosS',B8g,0,.78),bat='bateF',bg=-3,contra=('cellos',-1,.7),ent='pratoC4'),
  S('A',[('violinos',1,.85),('trompete',0,.7),('trompa',0,.8)],ost=('violasS',a8b,0,.75),pad=0,baixo=('tubaS',B8t,0,.8),bat='bateF',bg=-1,contra=('trombone',0,.65),ent='pratoC2')]),
'triste':dict(sala=3.2,lufs=-21,partes=[
  S('A',[('violino',1,.55)],arp=('harpa',a6,0,.45),pad=-6,baixo=('cellosP',B6l,-1,.45)),
  S('B',[('oboe',0,.6),('violino',0,.5)],arp=('harpa',a6b,0,.5),pad=-3,baixo=('baixoA',B6l,-1,.5),contra=('cellos',-1,.55)),
  S('A',[('violinos',1,.65),('violino',1,.6)],arp=('harpa',a6b,0,.55),pad=-1,baixo=('baixoA',B6l,-1,.6),contra=('trompa',-1,.45))]),
'torre':dict(sala=3.2,lufs=-18,luta='L8',partes=[
  S('A',[('trompa',0,.7)],arp=('vibra',a8,0,.55),pad=-7,baixo=('cellosP',B8l,0,.65),bat='torre',bg=-6,ent='marktree'),
  S('A',[('violinos',0,.78),('glock',1,.5)],arp=('harpa',a8,0,.65),pad=-3,baixo=('cellosP',B8,0,.72),bat='torre',bg=-2,contra=('trompa',-1,.6)),
  S('B',[('trompa',0,.88),('flauta',1,.65)],arp=('harpa',a8b,0,.7),pad=0,baixo=('cellosS',B8t,0,.78),bat='torre',contra=('cellos',-1,.65),ent='pratoC4',ost=('violasS',a8b,0,.6)),
  S('A',[('violinos',0,.88),('trompete',0,.65),('trompa',0,.8)],arp=('harpa',a8,0,.7),pad=0,baixo=('tuba',B8l,-1,.7),bat='torre',bg=1,contra=('trombone',0,.6),terca=('violas',0,.6),ent='pratoC2',ost=('violasS',a8b,0,.65))]),
'enigma':dict(sala=1.6,lufs=-20.5,partes=[
  S('A',[('marimba',0,.72)],arp=('violinosP',[0,-9,2,-9,1,-9,2,-9],0,.5),baixo=('cellosP',B8,-2,.65),bat='puzzle',bg=-3),
  S('A',[('clarinete',0,.65),('kalimba',0,.62)],arp=('violinosP',[0,-9,2,-9,1,-9,2,-9],0,.55),pad=-10,baixo=('cellosP',B8,-2,.7),bat='puzzle',bg=-1),
  S('B',[('vibra',0,.7),('flauta',0,.5)],arp=('harpaF',a8b,-1,.5),pad=-7,baixo=('cellosP',B8,-2,.7),bat='puzzle',contra=('fagote',-1,.5)),
  S('A',[('marimba',0,.75),('glock',0,.42),('clarinete',0,.6)],arp=('violinosP',a8b,0,.55),pad=-8,baixo=('cellosP',B8,-2,.72),bat='puzzle')]),
'multidao':dict(sala=1.6,lufs=-15.5,partes=[
  S('A',[('trompaS',0,1),('tromboneS',0,.9)],ost=('cellosS',g8b,-1,.95),pad=-9,baixo=('tubaS',B8t,-1,.9),bat='povo',bg=-1,ent='choque'),
  S('A',[('trompeteS',0,1),('violinosS',0,1)],ost=('violasS',g8,0,.9),pad=-5,baixo=('tubaS',B8g,-1,.88),bat='povo',terca=('trompaS',0,.9)),
  S('B',[('trompa',0,.95),('trompete',0,.8),('violinos',0,.9)],ost=('violasS',a8b,0,.9),pad=0,baixo=('cellosS',B8g,-1,.95),bat='povo',contra=('trombone',-1,.8),ent='pratoC2'),
  S('A',[('violinos',1,.95),('trompeteS',0,1),('trompaS',0,1)],ost=('cellosS',g8b,-1,1),pad=-2,baixo=('tubaS',B8g,-1,.92),bat='povo',bg=1,terca=('tromboneS',0,.95),ent='pratoC2')]),
'academia':dict(sala=2.2,lufs=-19,partes=[
  S('A',[('clarinete',0,.72)],arp=('violinosP',a8b,0,.52),baixo=('cellosP',B8,-2,.68),pad=-9,bat='escola',bg=-6,ent='marktree'),
  S('A',[('oboe',0,.7),('glock',0,.42)],arp=('harpa',a8,-1,.58),baixo=('fagoteS',B8,-2,.68),pad=-5,bat='escola',bg=-2,contra=('violas',-1,.52)),
  S('B',[('violinos',0,.8),('flauta',0,.62)],arp=('harpa',a8b,-1,.62),baixo=('cellosP',B8,-2,.75),pad=-1,bat='escola',contra=('trompa',-1,.58),ent='pratoC2'),
  S('A',[('violinos',0,.78),('clarinete',0,.65),('trompete',0,.5)],arp=('harpa',a8,-1,.62),baixo=('cellosP',B8,-2,.78),pad=-2,bat='escola',contra=('cellos',-1,.6),terca=('oboe',0,.55))]),
'torneio':dict(sala=2.2,lufs=-17,partes=[
  S('A',[('trompete',0,.85),('trompa',0,.75)],pad=-9,baixo=('timbales',B8l,0,.7),bat='torneio',bg=-3,ent='choque'),
  S('A',[('trompete',0,.88),('violinos',0,.8)],arp=('violasS',a8b,-1,.7),pad=-4,baixo=('tubaS',B8,-1,.78),bat='torneio',bg=-1,terca=('trompa',0,.7)),
  S('B',[('violinos',0,.88),('trompa',0,.8)],arp=('violasS',a8,-1,.72),pad=0,baixo=('cellosS',B8g,-1,.8),bat='torneio',contra=('trombone',-1,.65),ent='pratoC2'),
  S('A',[('trompete',0,.95),('violinos',1,.85),('trompa',0,.85)],arp=('violasS',a8b,-1,.75),pad=0,baixo=('tubaS',B8,-1,.85),bat='torneio',terca=('trombone',0,.7),ent='pratoC2')]),
'festa':dict(sala=1.4,lufs=-17,partes=[
  S('A',[('marimba',0,.85)],arp=('strum',[0,-9,1,2,-9,1],0,.6),baixo=('baixoP',B6b,-1,.8),pad=-12,bat='festa6',bg=-1.5),
  S('A',[('flautim',0,.72),('marimba',0,.75)],arp=('strum',[0,-9,1,2,-9,1],0,.65),baixo=('baixoP',B6b,-1,.85),pad=-8,bat='festa6',terca=('kalimba',0,.7)),
  S('B',[('violinos',0,.8),('trompeteS',0,.7)],arp=('balafonD',a6b,0,.65),baixo=('baixoP',B6b,-1,.85),pad=-4,bat='festa6',contra=('tromboneS',-1,.65)),
  S('A',[('flautim',0,.75),('marimba',0,.8),('violinosP',0,.8)],arp=('strum',[0,-9,1,2,-9,1],0,.7),baixo=('baixoP',B6b,-1,.88),pad=-6,bat='festa6',bg=.5,terca=('balafonD',0,.75))]),
'voo':dict(sala=2.6,lufs=-17,luta='L6',partes=[
  S('A',[('trompa',0,.85)],arp=('harpa',a6b,0,.68),ost=('violasS',[0,2,1,0,2,1],0,.6),pad=-4,baixo=('cellosS',B6b,-1,.72),bat='voo6',bg=-2,ent='pratoC4'),
  S('B',[('violinos',0,.88),('flauta',1,.6)],arp=('harpa',a6b,0,.72),ost=('violasS',[0,2,1,0,2,1],0,.7),pad=0,baixo=('cellosS',B6b,-1,.8),bat='voo6',contra=('trompa',-1,.72),ent='pratoC2'),
  S('A',[('violinos',0,.92),('trompa',0,.9),('trompete',0,.65)],arp=('harpa',a6b,0,.72),ost=('violasS',[0,2,1,0,2,1],0,.75),pad=1,baixo=('tuba',B6l,-1,.78),bat='voo6F',contra=('cellos',-1,.75),terca=('trombone',0,.6),ent='pratoC2')]),
'vooChefe':dict(sala=2.2,lufs=-15.5,partes=[
  S('A',[('trombone',0,.9),('tuba',0,.75)],ost=('cellosS',g8b,0,.9),pad=-8,padq='trem',baixo=('tubaS',B8t,0,.85),bat='guerra',bg=-2,ent='gongo'),
  S('A',[('trompa',1,.95),('trombone',0,.85)],ost=('violasS',a8b,1,.85),pad=-3,padq='trem',baixo=('tubaS',B8t,0,.9),bat='guerra',terca=('trompa',0,.7),ent='pratoC2'),
  S('B',[('violinos',1,.95),('trompete',1,.75)],ost=('violasS',g8,1,.9),pad=1,baixo=('cellosS',B8g,0,.92),bat='guerra',contra=('trombone',0,.8),ent='pratoC4'),
  S('A',[('trompa',1,1),('violinos',2,.9),('trompete',1,.8)],ost=('cellosS',g8b,0,1),pad=0,baixo=('tubaS',B8g,0,.92),bat='guerra',bg=1,contra=('violas',1,.8),ent='pratoC2')]),
}
def baseDe(inst):  # a nota mais grave confortável
    return min(x['m'] for x in B[inst])-1.5
def cabe(inst,n):
    lo=min(x['m'] for x in B[inst])-3; hi=max(x['m'] for x in B[inst])+4
    while n<lo: n+=12
    while n>hi: n-=12
    return n
def tirar(mel,H,comp,raiz,modo):
    """em cada compasso, as notas do acorde que ficariam a meio-tom de uma nota comprida da melodia"""
    on=[i for i,x in enumerate(mel) if x is not None]; r=[]
    for b,d in enumerate(H):
        s=set()
        for q,i in enumerate(on):
            fi=on[q+1] if q+1<len(on) else len(mel); a=max(i,b*comp); z=min(fi,(b+1)*comp)
            if z-a<1.6: continue
            pc=midi(raiz,modo,mel[i])%12
            for k in (0,2,4):
                c=midi(raiz,modo,d+k)%12
                if (c-pc)%12 in(1,11): s.add(c)
        r.append(s if len(s)<2 else set(list(s)[:1]))
    return r
ALVO={'terca':-5.5,'arpejo':-8.5,'serra':-9,'baixo':-8,'contra':-8.5,'cordas':-10,'bateria':-8}; ALVO_L={'terca':-4.5,'arpejo':-9,'serra':-6.5,'baixo':-7,'contra':-7.5,'cordas':-10,'bateria':-2.5}
FORTES={'luta','multidao','vooChefe','fogo','tempestade'}
def mesa(F,L,cortes,ps,nome,ir):
    """a mesa de mistura: mede cada papel em cada parte e põe-no à distância certa do canto"""
    pap=[q for q in ('canto','terca','arpejo','serra','baixo','contra','cordas','bateria') if q in F.pp]; al=ALVO_L if nome in FORTES else ALVO; som={}; lev={}
    for q in pap:
        a=F.toca(papel=q); o=mistura(a,ir); som[q]=o; Y=np.fft.rfft(o,axis=0); f=np.fft.rfftfreq(L,1/SR)[:,None]; w=np.sqrt(1/(1+(75/np.maximum(f,1))**4))*(1+.58*np.clip((f-1000)/2000,0,1)); y=np.fft.irfft(Y*w,L,axis=0); lev[q]=[]
        for i in range(len(ps)):
            z=y[int(cortes[i]):int(cortes[i+1])]; k=len(z)//4410; e=(z[:k*4410]**2).reshape(k,4410,2).mean(1).sum(1); e=e[e>e.max()*.01] if len(e) and e.max()>1e-9 else np.array([1e-9]); lev[q].append(10*np.log10(e.mean()+1e-12))
    o=np.zeros((L,2)); rel={}
    for q in pap:
        g=np.zeros(L); 
        for i,p in enumerate(ps):
            sub={'cordas':(p['pad'] or 0)*.7+3,'bateria':p['bg']*1.0+1}.get(q,0); usa={'terca':p['terca'],'arpejo':p['arp'],'serra':p['ost'],'baixo':p['baixo'],'contra':p['contra'],'cordas':p['pad'] is not None,'bateria':p['bat']}.get(q,1)
            c=0 if q=='canto' else np.clip(lev['canto'][i]+al[q]+sub-lev[q][i],-22,14) if usa else 0; g[int(cortes[i]):int(cortes[i+1])]=c; rel.setdefault(q,[]).append(round(lev[q][i]+c-lev['canto'][i],1) if usa else None)
        k=int(.12*SR); w=np.hanning(k*2+1); w/=w.sum(); G=np.fft.irfft(np.fft.rfft(10**(g/20))*np.fft.rfft(np.concatenate([w[k:],np.zeros(L-2*k-1),w[:k]])),L); o+=som[q]*G[:,None]
    return o,lev,rel
def faz(nome,so=None,camada=0):
    raiz,bpm,comp,modo=T[nome]; M1=MUS[nome]; e=30/bpm*SR; ma=m(A[nome]); mb=m(BB[nome]); ps=M1['partes']; hA=harmoniza(ma,comp,modo,0,0,FIX.get(nome)); hB=harmoniza(mb,comp,modo,None if nome!='triste' else 4,None,FIX.get(nome+'_b')); n9=sum(len(ma if p['mel']=='A' else mb) for p in ps); L=next_fast_len(round(n9*e),real=True); e=L/n9; F=Fita(L,semente=sum(map(ord,nome))+camada*7); G=lambda g:midi(raiz,modo,g); pos=0; ant=None; antC=None; pads=[]
    for ip,p in enumerate(ps):
        mel=ma if p['mel']=='A' else mb; H=hA if p['mel']=='A' else hB; n=len(mel); nb=n//comp; TI=tirar(mel,H,comp,raiz,modo); t0=pos*e; on=[i for i,x in enumerate(mel) if x is not None]
        if camada: # a luta: tambores, cordas graves a serrar e metais nos acordes
            for b,d in enumerate(H):
                tb=t0+b*comp*e; tri=[d,d+2,d+4]
                for i in range(comp): 
                    g=[0,0,1,0,0,2,0,1][i%8] if comp==8 else [0,0,1,0,2,1][i]; F.nota('cellosS',tb+i*e,e*.8,cabe('cellosS',G(tri[g]-7)),.95 if i%(comp//2)==0 else .78); F.nota('violasS',tb+i*e,e*.8,cabe('violasS',G(tri[g])),.85 if i%(comp//2)==0 else .7,-3)
                for i,v in (((0,.95),(3,.8)) if comp==6 else ((0,.95),(3,.8),(6,.85))):
                    for q,ins in ((d-7,'tubaS'),(d,'tromboneS'),(d+2,'trompaS'),(d+4,'trompaS')): F.nota(ins,tb+i*e,e*.9,cabe(ins,G(q)),v,-4)
            ritmo(F,R[M1['luta']],t0,nb,comp,e,0,ip,len(ps)); pos+=n; continue
        F.papel='canto'
        for q,(ins,o,v) in enumerate(p['lead']):   # a melodia
            for k,i in enumerate(on):
                fi=on[k+1] if k+1<len(on) else n; du=min(fi-i,comp+2); g=G(mel[i])+12*(1+o); g=cabe(ins,g); fr=np.sin((i%(comp*4))/(comp*4)*np.pi)*.07; f1=i%comp; vv=v+fr+(.05 if f1==0 else -.03 if f1%2 else 0)
                F.nota(ins,t0+i*e,(du-.12)*e if I[ins][5] else du*e,g,min(1,max(.1,vv)),2.5-q*2.2,humano=.006)
        F.papel='terca'
        if p['terca']:
            ins,o,v=p['terca']
            for k,i in enumerate(on):
                fi=on[k+1] if k+1<len(on) else n; d=H[i//comp]; tri={(d+x)%7 for x in (0,2,4)}; g=mel[i]-2
                if g%7 not in tri: g=next((mel[i]-x for x in (3,2,4,5) if (mel[i]-x)%7 in tri),g)
                F.nota(ins,t0+i*e,(min(fi-i,comp+2)-.14)*e,cabe(ins,G(g)+12*(1+o)),v+(.04 if i%comp==0 else 0),-3.5)
        for b,d in enumerate(H):
            tb=t0+b*comp*e
            F.papel='arpejo'
            if p['arp']:
                ins,pat,o,v=p['arp']; lo=baseDe(ins); r0=G(d)+12*(1+o)
                while r0-12>=max(lo,raiz-1+12*o): r0-=12
                while r0<lo: r0+=12
                esc=[r0+(G(d+k)-G(d)) for k in (0,2,4,7,9,11,14)]; esc=[x if x%12 not in TI[b] else esc[q9-1] if q9 else esc[2] for q9,x in enumerate(esc)]; passo9=comp/len(pat)
                for i,k in enumerate(pat):
                    if k<0: continue
                    F.nota(ins,tb+i*passo9*e,e*1.6,cabe(ins,esc[k]),v+(.08 if i==0 else -.02 if i%2 else .02),-6.5)
            F.papel='serra'
            if p['ost']:
                ins,pat,o,v=p['ost']; esc=[G(d+k)+12*(1+o) for k in (0,2,4,7,9,11)]; 
                for i,k in enumerate(pat):
                    F.nota(ins,tb+i*comp/len(pat)*e,e*.75,cabe(ins,esc[k]-(12 if ins in('cellosS',) else 0)),v+(.1 if i==0 else .05 if i%(comp//2)==0 else -.05),-6)
            F.papel='baixo'
            if p['baixo']:
                ins,pat,o,v=p['baixo']; 
                for i,q,du in pat:
                    g=G(d)+{'r':0,'5':G(d+4)-G(d),'8':12,'3':G(d+2)-G(d)}[q]+12*(1+o)-12; 
                    while g>raiz+9+12*max(0,1+o)-(0 if o>-1 else 0) and g-12>=28: g-=12
                    if ins=='timbales': g=41.7+((g-41.7)%12)
                    F.nota(ins,tb+i*e,(du-.1)*e,cabe(ins,g),v+(.06 if i==0 else 0),-4.5)
            F.papel='contra'
            if p['contra']:
                ins,o,v=p['contra']; cs=[]
                for h in range(2):
                    tr=[G(d+k)+12*x for k in (0,2,4) for x in range(-2,4)]; alvo=(antC if antC is not None else G(4)+12*(1+o)); lo=baseDe(ins)+2; c=sorted([x for x in tr if x%12 not in TI[b] and x>=lo and x<=G(7)+12*(1+o)+4],key=lambda x:abs(x-alvo)+(3.2 if x==alvo else 0)+(1.5 if h and x>alvo else 0)); antC=c[0] if c else alvo; cs.append(antC)
                if cs[0]==cs[1] or comp==6 and b%2: F.nota(ins,tb,(comp-.15)*e,cabe(ins,cs[0]),v,-4)
                else: F.nota(ins,tb,(comp/2-.1)*e,cabe(ins,cs[0]),v,-4); F.nota(ins,tb+comp/2*e,(comp/2-.1)*e,cabe(ins,cs[1]),v-.04,-4)
            if p['pad'] is not None:
                ant=vozes(ant,raiz,modo,d,4,raiz+2 if raiz>47 else 50,raiz+26 if raiz>47 else 76,TI[b]); pads.append((tb,comp*e,list(ant),p['pad'],p['padq']))
            else: pads.append((tb,comp*e,None,0,''))
        F.papel='bateria'
        if p['bat']: ritmo(F,R[p['bat']],t0,nb,comp,e,p['bg'],ip,len(ps))
        # as passagens entre partes
        if p['ent']:
            x=p['ent']; c=B['p.'+x][0]
            if x in('pratoC2','pratoC4','bomboR','rufo'): F.bate(x,t0-c['n']*(.86 if x!='rufo' else .95),.72,-3); F.bate('prato',t0,.75,-3); 
            else: F.bate(x,t0,.78,0)
        pos+=n
    F.papel='cordas'
    for v in range(4):
        i=0
        while i<len(pads):
            if pads[i][2] is None: i+=1; continue
            t,du,q,g,tp=pads[i]; j=i+1
            while j<len(pads) and pads[j][2] is not None and pads[j][2][v]==q[v] and pads[j][3]==g and pads[j][4]==tp and j-i<4: du+=pads[j][1]; j+=1
            n=q[v]; ins='cellos' if n<55 else 'violas' if n<65 else 'violinos'
            if tp=='trem' and n>=57: ins='violinosT'
            F.nota(ins,t-.03*SR,du-.02*SR,cabe(ins,n),.5+.035*max(-6,g),-8+g*.9,lado=(-.1,.1,-.15,.15)[v],humano=.012); i=j
    if so=='analisa': return F,L,(hA,hB)
    ir=sala(M1['sala'],.45,semente=11)
    if camada: o=mistura(F.toca(),ir,.7)
    else: cortes=np.cumsum([0]+[len(ma if p['mel']=='A' else mb) for p in ps])*e; o,lev,rel=mesa(F,L,cortes,ps,nome,ir); print('  ',' | '.join(f'{q} '+' '.join(str(x) for x in v) for q,v in rel.items() if q!='canto'))
    alvo=M1['lufs'] if not camada else -16.5; o=limita(o,ganhoPara(o,alvo)); return o,L
def ritmo(F,r,t0,nb,comp,e,bg,ip,np9):
    for ins,pat in r.items():
        if ins=='timb': continue
        cs=pat.split('|')
        for b in range(nb):
            c=cs[b%len(cs)]; vira=b==nb-1
            for i,x in enumerate(c):
                if x=='.': continue
                if vira and i>=len(c)*.5 and ins in('congaB','frame'): continue
                F.bate(ins,t0+(b*comp+i*comp/len(c))*e,VEL[x]*(.96+.04*np.sin(b)),bg-2.2)
    # no último compasso, os tambores anunciam a mudança
    tb=[k for k in ('tomA','tomB','congaA','congaM','congaB','tenorA','tenor','frameP') if k in r or k in('congaA','frameP')]; forte=any(k in r for k in('gigante','tomB','tenor')); L9=('tenorA','tomA','tenor','tomB','gigante') if forte else ('congaA','congaM','congaA','congaB','frameP') if 'congaB' in r else ()
    if L9:
        n=8 if comp==8 else 6; t1=t0+(nb*comp-comp/2)*e
        for i in range(n): F.bate(L9[min(len(L9)-1,i*len(L9)//n)],t1+i*comp/2/n*e,.55+.4*i/n,bg-2.5)
if __name__=='__main__':
    os.makedirs('musica',exist_ok=True); l=sys.argv[1:] or list(MUS)
    for nome in l:
        t=time.time(); o,L=faz(nome); grava(o,'musica/'+nome,96); r=lufs('musica/'+nome+'.mp3'); print(nome.ljust(11),'%.1f s'%(L/SR),'LUFS',r,'%.0f KB'%(os.path.getsize('musica/'+nome+'.mp3')/1024),'em %.0f s'%(time.time()-t),flush=True)
        if MUS[nome].get('luta'): o,L2=faz(nome,camada=1); assert L2==L; grava(o,'musica/'+nome+'_l',64,mono=1,sr=32000); print('   luta','LUFS',lufs('musica/'+nome+'_l.mp3'),'%.0f KB'%(os.path.getsize('musica/'+nome+'_l.mp3')/1024),flush=True)
