import numpy as np,json,struct,io,random,base64
from PIL import Image,ImageDraw,ImageFont
from pathlib import Path
random.seed(4)
out=Path('../../outputs/4F-5F-V6')
out.mkdir(exist_ok=True,parents=True)
beams=[];B=[];walls=[];lights=[];areas=[]
W='f6eee1';M='a29f95';K='292c31';D='161d28';F='c3af91';A='f6f4ec';G='21625b'
def b(x,y,z,w,h,d,c=W,t='paint',solid=False):
 B.append((x,y,z,w,h,d,c,t,zone))
 if solid:walls.append([x-w/2,x+w/2,z-d/2,z+d/2])
def area(x,z,w,d,f=F,t='tile'):
 areas.append([x-w/2,x+w/2,z-d/2,z+d/2,zone])
 b(x,-.05,z,w,.1,d,f,t);b(x,2.85,z,w,.1,d,A,'ceil')
def lamp(x,z,r=False):
 lights.append([x,z])
 w,d=(.21,1.24) if r else (1.24,.21)
 b(x,2.755,z,w+.07,.09,d+.07,M);b(x,2.699,z,w,.03,d,'fffdf5','light');b(x,2.682,z,w,.01,.015,'bbbcb5')
def wall(x,z,w,d,c=W):
 b(x,1.4,z,w,2.8,d,c,'stucco',True);b(x,.047,z,w+.02,.094,d+.02,'807b72','trim')
def side(x,a,e,doors=[],openings=[]):
 p=a
 for z in sorted(doors+openings):
  if z-.6>p:wall(x,(p+z-.6)/2,.12,z-.6-p)
  b(x,2.5,z,.14,.6,1.2)
  for s in [-1,1]:b(x,1.1,z+s*.568,.17,2.2,.065,M)
  b(x,2.21,z,.17,.06,1.15,M)
  if z in doors:
   walls.append([x-.05,x+.05,z-.54,z+.54])
   pass
  else:pass
  p=z+.6
 if e>p:wall(x,(p+e)/2,.12,e-p)
def bins(x,z,r=1):
 for i,c in enumerate(['91bd99','d08a67','d5bc88']):
  X=x+i*.47*(1-r);Z=z+i*.47*r
  b(X,.38,Z,.44,.76,.44,c,'paint',1);b(X,.72,Z,.46,.115,.46,'347ac1');b(X,.85,Z,.44,.16,.44,c);b(X,.86,Z,.455,.09,.24,K)
def board(x,z,w=2.6):
 b(x,1.53,z,.09,1.22,w,M);b(x,1.53,z,.11,1.16,w-.07,A);b(x,.935,z,.23,.04,w,M)
 for j in range(4):
  b(x,1.68,z-w*.37+j*.34,.12,.38,.29,['f0d692','dddcd4','94b9c9','efe2d2'][j],'paper')
def window(x,z,w):
 b(x,1.65,z,w,1.8,.09,D,'night')
 for i in range(5):b(x+w*(i/4-.5),1.65,z,.047,1.86,.14,M)
 for y in [.75,1.95,2.55]:b(x,y,z,w,.05,.14,M)
def shelf(x,z):
 b(x,1,z,1.55,2,.38,'827e72','paint',1)
 for i in range(5):
  for j in range(18):
   h=random.uniform(.23,.35);b(x-.68+j*.08,.12+i*.37+h/2,z-.2,.074,h,.15,random.choice([W,A,M,K,'8b5244','455b72']))
def chair(x,z,s=1,c=K):
 b(x,.44,z,.46,.11,.43,c);b(x,.72,z+s*.21,.46,.5,.07,c,'mat');rod((x,.061,z),(x,.42,z),.036,'555455')
 for a in np.arange(5)*1.25664:
  X,Z=x+.26*np.sin(a),z+.26*np.cos(a);rod((x,.088,z),(X,.057,Z),.019,K);rod((X-.025,.036,Z),(X+.025,.036,Z),.035,K)
def desk(x,z,s=1,pc=True):
 b(x,.72,z,1.54,.055,.75,'edeae1','paint',1)
 for i in [-1,1]:
  b(x+i*.69,.36,z,.06,.69,.62,M)
 if pc:
  for i in [-1,1]:
   X=x+i*.32
   b(X,1.09,z,.6,.37,.06,K);b(X,1.09,z+s*.031,.563,.33,.005,D)
   b(X,.85,z,.043,.2,.04,M);b(X,.76,z,.24,.02,.17,K)
  b(x,.765,z+s*.27,.45,.022,.15,K,'mat');b(x+.34,.77,z+s*.29,.07,.04,.11,K)
  chair(x,z+s*.71,s);walls.append([x-.21,x+.21,z+s*.71-.22,z+s*.71+.22])
def rod(p,q,r=.019,c='504946',t='iron'):
 beams.append((p,q,r,0,c,t,zone))
def bar(p,q,h,d,c,t='iron'):
 beams.append((p,q,h,d,c,t,zone))
zone='4F | Main'
area(0,12.86,2.8,25.72,'c5b59c','vinyl')
doors=[1.55,5.5,8.08,16.49,19.65,24.55]
side(1.4,0,25.72,[5.5,16.49,19.65,24.55],[1.55,8.08])
for i,z in enumerate(doors):
 name='B'+str(406-i)
 b(1.145,2.19,z-.56,.365,.141,.035,'ffffff',name)
 b(1.322,2.19,z-.56,.034,.165,.056,'737278','brushed')
 if z not in (1.55,8.08):
  b(1.364,1.09,z,.127,2.17,1.084,'e9e0d1','trim')
  b(1.291,1.25,z-.105,.032,1.62,.142,'8a8073','trim')
  b(1.271,1.25,z-.105,.012,1.57,.109,'373736','glassdark')
  b(1.271,1.01,z+.35,.06,.18,.071,'958873','brushed')
  rod((1.222,1.04,z+.35),(1.222,1.04,z+.21),.016,'c2bfb6','brushed')
  if i==4:
   for j in range(12):
    b(1.289,1.52+(j%4)*.064,z+.075+(j//4)*.088,.016,.053,.074,random.choice(['7092b3','d89644','9c624e','6a9a7e']),'paper')
  else:b(1.287,1.58,z+.27,.012,.077,.22,W,'paper')
 # sloped steel threshold
 bar((.635,.015,z),(1.324,.078,z),.017,1.043,'716f6d','plate')
 b(1.295,.045,z,.035,.093,1.046,'686969','trim')
for i in range(10):
 z=.493+i*.986;b(-1.246,1.394,z,.045,2.79,.986,'c3bb7a','grid',1);b(-1.216,1.39,z-.49,.047,2.78,.039,'58554b','iron')
b(-1.171,.071,4.93,.18,.142,9.86,'908c7e','zinc')
b(-1.079,2.636,4.93,.39,.32,9.86,'e4dccb','stucco')
# services strip along doors
b(1.117,.006,12.86,.47,.01,25.72,'a5a39d','vinyl')
for x in [.886,1.32]:b(x,.013,12.86,.018,.004,25.72,'737477','trim')
for z in [2.72,4.45,6.68,9.38,12.58,15.4,17.63,20.88,23.39,25.52]:
 b(1.201,1.4,z,.303,2.8,.345,'e7deca','stucco',1)
 b(1.196,.045,z,.324,.09,.36,'77736f','trim')
for z in [2.74,6.68,9.36,15.4,20.88,25.53]:
 b(.067,2.598,z,2.605,.405,.309,'e3dac9','stucco')
for z in [1.03,4.36,7.97,10.56,12.19,13.92,15.94,17.55,19.18,21.63,23.2,24.94]:
 x=-.382 if z>9 else -.12
 lights.append([x,z]);b(x,2.765,z,.903,.067,.229,'b0ada7','trim')
 b(x,2.705,z,.855,.063,.194,'fffef7','light')
b(.286,2.611,17.48,.21,.378,16.28,'e3dacb','stucco')
for z in [3.7,8.8,12.77,22.24]:
 b(.789,2.793,z,.414,.018,.415,'928e85','trim');b(.789,2.782,z,.396,.014,.396,'ebe7dc','paint')
for z in [10.19,18.64,20.23,25.48]:
 b(-1.037,1.4,z,.283,2.8,.287,'e7deca','stucco',1)
 b(-1.026,.05,z,.307,.1,.304,M,'trim')
side(-1.155,9.86,25.72,[])
b(-1.013,.083,17.78,.175,.158,15.66,'b7b0a0','stucco')
for x in [-.917,-.833]:
 b(x,.02,17.78,.028,.033,15.66,'837e74','brushed')
for x,z in [(-.94,9.922),(1.014,20.66),(1.015,23.24)]:
 rod((x,0,z),(x,2.81,z),.047,'ded6c7','trim')
 for y in [.18,1.17,2.52]:rod((x,y,z),(x,y+.028,z),.053,'958975','trim')
# recessed service door, handle on far edge
z=19.43
b(-1.065,1.1,z,.086,2.2,1.309,'807b70','trim')
for k in [-1,1]:b(-1.013,1.074,z+k*.303,.033,2.146,.602,'e3dac5','trim')
b(-.992,1.696,z+.284,.019,.485,.254,'827e71','brushed')
b(-.977,1.696,z+.284,.019,.441,.214,'262422','glassdark')
rod((-.918,.84,z+.476),(-.918,1.237,z+.476),.017,'b5ac99','brushed')
for y in [.84,1.237]:rod((-.918,y,z+.476),(-1.004,y,z+.476),.017,'b5ac99','brushed')
bar((-.999,.078,z),(-.504,.01,z),.014,1.2,'706e69','plate')
# cabinet on left viewed from 13
b(1.203,1.4,13.782,.318,2.8,2.202,'e9dfcc','stucco',1)
b(1.032,.878,13.76,.038,1.71,.846,'817e71','trim')
b(1.003,.873,13.76,.027,1.66,.812,'e9e2d6','trim')
for y in [1.068,1.36]:b(.988,y,13.76,.008,.009,.81,'736d64')
rod((.989,1.224,13.76),(.944,1.224,13.76),.098,'af2524','trim')
rod((.989,1.515,13.76),(.902,1.515,13.76),.061,'ff2d12','signal')
b(.984,.763,13.76,.013,.13,.421,'f4eee4','hydrant')
# notice board and stationery
z=11.93
b(-1.046,1.518,z,.086,1.278,2.87,'a7a79e','brushed')
b(-.996,1.518,z,.021,1.243,2.831,'f9faf3','trim')
b(-.942,.886,z,.193,.033,2.889,M,'brushed')
for j,(y,k,c) in enumerate([(1.79,.39,'f1ab6e'),(1.76,.03,W),(1.435,.05,'faf5ea'),(1.784,-.36,'e1eee1')]):
 b(-.977,y,z+k,.009,.3,.235,c,'paper')
 b(-.968,y+.148,z+k,.012,.02,.244,'61615f')
b(-.921,1.43,10.993,.122,.093,.208,'265786','trim')
for i in range(3):rod((-.92,1.43,10.98+i*.028),(-.92,1.57,10.931+i*.075),.01,[K,'a63323',K][i])
b(-.924,.924,12.546,.062,.044,.138,'407a9e')
# three recycling stations
for i,(c,bag) in enumerate([('deae55','eee9dc'),('d18155','3084c9'),('98ac8f','2c82c4')]):
 z=14.86+i*.537
 b(-.792,.371,z,.47,.742,.474,c,'trim',1)
 b(-.79,.701,z,.496,.114,.495,bag,'trim')
 b(-.79,.777,z,.51,.064,.512,c,'trim')
 b(-.831,.889,z,.396,.184,.466,c,'trim')
 b(-.885,1.005,z,.295,.07,.463,c,'trim')
 b(-.62,.911,z,.038,.161,.342,'4c4a47','brushed')
 b(-.593,.912,z,.018,.134,.31,'20201d','glassdark')
 b(-.548,.451,z,.021,.24,.184,'e4d9bc','paper')
# hanging direction sign
b(-.399,2.378,16.154,1.199,.334,.039,'f7f4e7','way')
for x in [-.93,.13]:b(x,2.663,16.154,.021,.274,.021,M,'brushed')
# mobile board with tray on casters
z=22.586
b(-.732,1.383,z,.068,1.098,1.95,'878581','brushed')
b(-.729,1.383,z,.083,1.056,1.91,'f8f8f6','trim')
b(-.649,.794,z,.206,.026,1.943,M,'brushed')
b(-.64,.826,z,.062,.039,.152,'366681')
for k in [-1,1]:
 for i in range(2):rod((-.624,.824,z+.24*k+i*.17),(-.624,.824,z+.24*k+.12+i*.17),.011,K)
 b(-.729,.908,z+k*1.022,.047,1.621,.043,K,'trim')
 b(-.727,.096,z+k*1.022,.625,.062,.058,K,'trim')
 for x in [-1,-.453]:rod((x,.047,z+k*1.022-.021),(x,.047,z+k*1.022+.021),.047,K)
walls.append([-1.1,-.51,z-1.055,z+1.055])
b(-.73,.286,z,.031,.046,2.06,K)
zone='B406'
area(5.4,2.3,8,4.4,'948f83','carpet')
# Outer surfaces of the lab exposed to the open stairwell.
b(5.401,1.457,.024,8.02,2.918,.012,'000000','night')
b(5.401,2.909,2.305,8.02,.01,4.548,'000000','night')
for z in [.1,4.5]:wall(5.4,z,8,.12)
wall(9.4,2.3,.12,4.4)
b(9.315,1.64,2.3,.08,1.71,3.65,'000000','night')
for z in [.48,1.39,2.3,3.21,4.12]:b(9.24,1.64,z,.08,1.72,.045,M)
b(9.23,1.84,2.3,.07,.05,3.7,M)
for x in [3.22,4.78,7.31]:
 for s in [-1,1]:
  desk(x,2.24+s*.38,s)
  rod((x+.55,.75,2.24+s*.59),(x+.55,.978,2.24+s*.59),.037,'7cacb0','trim');rod((x+.55,.978,2.24+s*.59),(x+.55,1.016,2.24+s*.59),.021,A)
  b(x-.55,.759,2.24+s*.59,.27,.01,.18,A,'paper')
b(8.38,.71,2.24,.57,.07,1.55,A,'paint',1)
for z in [1.59,2.88]:b(8.42,.35,z,.1,.7,.08,M)
b(8.91,.45,2.24,.44,.1,.46,K);b(9.11,.72,2.24,.06,.52,.47,K);b(8.91,.23,2.24,.075,.46,.075,K)
walls.append([8.69,9.12,2,2.48])
for x in [3.15,4.12,5.09,6.06]:
 b(x,.79,4.19,.95,1.58,.46,'b5b4ad','paint',1)
 for i in range(4):
  y=.22+i*.385;b(x,y,3.948,.915,.37,.037,'cac7b8');b(x,y+.105,3.915,.24,.041,.035,K)
 b(x,1.765,4.19,.77,.35,.43,'ae855c')
shelf(7.64,4.19)
for x in [3.05,5.42,7.88]:lamp(x,2.22)
# Closed leaf, independent of the room. The viewer rotates this whole mesh
# around the room-side hinge and supplies its moving collision shape.
zone='B406 | Door'
for z,d in [(1.165,.28),(1.764,.624)]:
 b(1.46,1.094,z,.05,2.154,d,'dcd8c9','trim')
for y,h in [(.221,.408),(2.003,.336)]:
 b(1.46,y,1.3785,.05,h,.147,'dcd8c9','trim')
b(1.46,1.13,1.3785,.006,1.41,.147,'718793','glass')
for s in [-1,1]:
 face=1.46+s*.028
 for z in [1.305,1.452]:
  b(face,1.13,z,.014,1.448,.017,M,'brushed')
 for y in [.425,1.835]:
  b(face,y,1.3785,.014,.019,.147,M,'brushed')
 b(face,.106,1.55,.009,.158,1.022,'9c9a94','brushed')
 b(face,1.027,1.945,.021,.187,.069,'bcb9b1','brushed')
 rod((face,1.042,1.945),(face+s*.068,1.042,1.945),.022,M,'brushed')
 rod((face+s*.068,1.042,1.949),(face+s*.068,1.042,1.786),.016,'e3ded2','brushed')
for y in [.22,1.09,1.96]:
 rod((1.486,y-.056,1.025),(1.486,y+.056,1.025),.012,M,'brushed')
# Room-side electronic lock and keypad
b(1.503,1.362,1.907,.04,.27,.18,'303b44','trim')
for i in range(3):
 for j in range(3):
  b(1.526,1.381-.049*i,1.956-.049*j,.01,.034,.034,'c8c8bf','trim')
zone='B406'
for x in [3.22,4.78,7.31]:
 for sign in [-1,1]:
  z=2.24+sign*.38
  for k in [-1,1]:
   b(x+.32*k+.19, .925,z+.037*sign,.011,.005,.004,'79d5c1','light')
  b(x,.78,z+sign*.27,.443,.014,.137,'7e807b','keys')
  b(x,.702,z+sign*.377,1.53,.019,.005,'807b74','trim')
for i in range(5):
 b(2.84+i*.42,1.55,.168,.31,.43,.01,['f3efe2','ceccbf','e2dab2'][i%3],'paper')
# Walkable adjacent lab B404 (modeled from real photo IMG_011)
zone='B404'
area(4.6,8.4,6.4,4.4,'d2c8b4','linoleum')
wall(4.6,6.2,6.4,.12)
wall(4.6,10.6,6.4,.12)
wall(7.8,8.4,.12,4.4)
# Inward-opened door leaf against north jamb with small red sticker
b(1.98,1.09,7.45,.98,2.15,.05,'dcd8c9','trim')
b(1.98,1.56,7.418,.13,.13,.01,'b83227','trim')
# East night window with green blinds
b(7.71,1.64,8.4,.08,1.71,3.4,'000000','night')
for z in [6.7,7.55,8.4,9.25,10.1]:b(7.64,1.64,z,.08,1.72,.045,M)
b(7.63,1.86,8.4,.07,.05,3.46,M)
for k in range(5):b(7.62,2.42-k*.07,8.4,.03,.045,3.3,'4e8f76','vinyl')
# Ceiling fluorescent fixtures
for lx in [3.2,5.8]:
 for lz in [7.6,9.2]:lamp(lx,lz)
# Desks along north wall leaving wide central walkway
desk(3.6,6.82,1)
desk(5.6,6.82,1)
# Whiteboard on north wall and white air purifier
b(3.9,1.52,6.30,1.65,1.05,.04,M,'brushed')
b(3.9,1.52,6.33,1.57,.97,.02,A,'trim')
b(2.25,.34,6.55,.36,.68,.24,'ecebe6','trim',1)
b(2.25,.56,6.675,.28,.16,.015,'4a5460','glassdark')
# Brown leather sofa facing center
b(4.9,.28,9.25,1.72,.28,.78,'5a3826','mat',1)
b(4.9,.64,9.56,1.72,.56,.18,'4e2f20','mat')
for s in [-1,1]:b(4.9+s*.80,.46,9.25,.14,.36,.78,'4a2c1d','mat')
for s in [-1,1]:
 for k in [-1,1]:b(4.9+s*.72,.08,9.25+k*.30,.08,.16,.08,'2a1b12','trim')
# Tall bookshelves along south wall
shelf(3.7,10.35)
shelf(5.4,10.35)
# Mini-fridge and dartboard in south-west corner
b(1.95,.48,10.12,.54,.96,.52,'eaeae5','trim',1)
b(1.95,.50,9.85,.48,.86,.02,'f5f5f2','trim')
b(2.14,.74,9.825,.03,.18,.03,M,'brushed')
rod((2.45,1.65,10.50),(2.45,1.65,10.45),.22,'1c1f22','trim')
rod((2.45,1.65,10.445),(2.45,1.65,10.435),.14,'e5e0d4','trim')
rod((2.45,1.65,10.432),(2.45,1.65,10.422),.045,'c93028','trim')
# Soccer ball resting near east window
b(6.85,.13,8.45,.24,.24,.24,'f3f1ec','vinyl')
b(6.85,.25,8.45,.11,.02,.11,'d48832','trim')
b(6.97,.13,8.45,.02,.11,.11,'2a3038','trim')
# Stair assembly. Positive x points into the two adjacent flights.
iron='504541';steel='a4a19a';rust='80665b';coal='36302e'
def stairs(x,z,main):
 Z=z
 N=10;run=.265;rise=.175;L=N*run;H=N*rise
 walls.append([x,x+L+1.12,z-1.32,z+1.32])
 def step(X,Y,Z,s):
  b(X+run/2,Y-.018,Z,run+.002,.036,1.244,'725d54','plate')
  b(X+.011,Y-s*rise/2,Z,.022,rise,1.245,'654f47','iron')
  b(X+(.023 if s>0 else .242),Y+.002,Z,.044,.006,1.242,'e6ce83','trim')
  b(X+(.023 if s>0 else .242),Y-.013,Z,.048,.024,1.242,'a79565','brushed')
 for s in [-1,1]:
  center=z+s*.678
  for i in range(N):
   X=x+i*run;Y=-s*(i+1)*rise
   step(X,Y,center,s*-1)
   if main:
    step(X,Y+s*2*H,center,s*-1)
  for k in [-1,1]:
   z0=center+k*.586
   for y in ([0,s*2*H] if main else [0]):
    bar((x,y-.085,z0),(x+L,y-.085-s*H,z0),.18,.065,coal)
  edge=z+s*1.297
  for j in [0,3,6,9]:
   X=x+.08+j*run;Y=-s*(j+1)*rise
   rod((X,Y-.02,edge),(X,Y+1.005,edge),.021,iron)
  for h in [.42,1.0]:
   rod((x,h-s*.115,edge),(x+L,h-s*(H+.115),edge),.023,iron)
  if main and s==-1:
   rod((x+L,H,edge),(x+L,H+1.115,edge),.024,iron)
   for y in [.535,1.115]:rod((x+L,H+y,edge),(x+L+1.16,H+y,edge),.023,iron)
  if s==1:bar((x,.39,edge),(x+L,.39-H,edge),.95,.036,coal)
  # intermediate landing with railing
  b(x+L+.606,-s*H-.075,z,1.212,.15,2.74,'66574d','plate')
  b(x+L+1.16,-s*H+.431,z,.044,.84,2.74,iron,'iron')
  for k in [-1,0,1]:
   rod((x+L+1.16,-s*H,z+k*1.3),(x+L+1.16,-s*H+1.08,z+k*1.3))
  rod((x+L+1.16,-s*H+1.08,z-1.31),(x+L+1.16,-s*H+1.08,z+1.31))
  bar((x,.446,z+s*.052),(x+L,.446-s*H,z+s*.052),.962,.046,iron)
  for i in [0,5,10]:
   y=-s*rise*i
   rod((x+i*run,y-.12,z+s*.07),(x+i*run,y+1.015,z+s*.07),.026,iron)
  rod((x,1.01,z+s*.07),(x+L,1.01-s*H,z+s*.07),.027,'695850')
  for h in [1.01,.32]:
   rod((x,h,z+s*.07),(x-.135,h,z+s*.07),.027,'695850')
  if main:
   bar((x,s*2*H+.44,z+s*.052),(x+L,s*H+.44,z+s*.052),.95,.05,iron)
 for h in [1.01,.32]:
  for i in range(8):
   def curve(j):return (x-.135-.07*np.sin(j*np.pi/8),h,z+.07*np.cos(j*np.pi/8))
   rod(curve(i),curve(i+1),.027,'695850')
 b(x+1.98,1.85,z-1.394,4.02,9.2,.115,'eee9df','stucco')
 b(x+L+.61,-H+.405,z+1.32,1.205,.84,.034,iron,'iron')
 rod((x+L,-H+1.03,z+1.32),(x+L+1.16,-H+1.03,z+1.32))
 b(x+1.95,6.46,z,3.92,.14,2.79,coal,'iron')
zone='13 | Steel landing'
areas.append([-1.15,1.4,-3.62,0,zone])
b(.125,-.079,-1.81,2.55,.154,3.62,'8e7468','plate')
for z in [-.27,-1.07,-1.98,-2.88,-3.57]:
 b(.13,.0001,z,2.55,.004,.009,'413635','iron')
for z in [-1.516,-2.426]:
 b(-.075,.009,z,2.056,.021,.84,'333437','rubber')
 b(-.075,.021,z,2.005,.007,.796,'373e43','loop')
b(.067,.001,-.416,2.31,.007,.829,'c3b29a','vinyl');b(.067,.009,-.827,2.314,.016,.025,steel,'brushed')
# left parapet and overhead structure
b(-1.111,.48,-1.931,.044,.837,3.32,iron,'iron',True)
for z in [-.345,-1.41,-2.5,-3.572]:
 rod((-1.112,0,z),(-1.112,1.12,z),.019,iron)
rod((-1.11,1.111,-.29),(-1.11,1.111,-3.61),.024,iron)
b(.08,3.44,-1.8,2.68,.115,3.6,'695f54','iron')
for z in [-.39,-1.72,-3.4]:
 b(.08,3.26,z,2.72,.285,.125,coal,'iron')
 b(.08,3.115,z,2.72,.025,.2,iron,'iron')
for x in [-1.1,1.37]:b(x,3.29,-1.8,.165,.33,3.6,coal,'iron')
for x,z in [(-1.11,-.33),(1.363,-.78)]:
 b(x,1.68,z,.143,3.36,.145,'75665b','iron',True)
 b(x,.007,z,.22,.022,.22,iron,'plate')
# outer doorway, inside of other building visible through glass
for x,w in [(-1.277,.445),(1.245,.68)]:
 b(x,1.7375,-3.64,w,3.475,.13,W,'stucco',1)
b(-.075,3.055,-3.642,2.03,.841,.13,W,'stucco')
walls.append([-1.17,1.48,-3.73,-3.562])
for x in [-1.045,.904,.015]:
 b(x,1.121,-3.538,.122,2.24,.102,'bfbeb6','brushed')
for y,h in [(.064,.128),(1.06,.093),(2.182,.136),(2.626,.05)]:
 b(-.07,y,-3.54,2.053,h,.099,'c7c8c4','brushed')
for x in [-1.08,.937,-.07]:b(x,2.42,-3.535,.043,.411,.061,steel,'brushed')
b(-.074,1.328,-3.561,2.014,2.61,.009,'bac6b6','glass')
for x in [-.058,.103]:
 rod((x,1.051,-3.49),(x,1.051,-3.393),.028,steel,'brushed')
 rod((x,1.051,-3.43),(x,1.051,-3.367),.049,'938e86','brushed')
rod((-.99,2.844,-3.535),(1.26,2.844,-3.535),.022,steel,'trim')
rod((1.233,2.844,-3.535),(1.233,3.35,-3.535),.024,steel,'trim')
b(-.04,2.787,-3.48,1.23,.051,.075,'fcf0d4','light')
for x in [-1.242,1.217]:
 b(x,1.41,-6.55,.096,2.82,5.91,'c0bcaa','stucco')
 b(x,.069,-6.55,.113,.138,5.91,'433d33','trim')
for z in [-4.99,-7.04,-8.88]:
 b(0,2.649,z,1.19,.052,.216,A,'light')
 for x in [-1.1,1.1]:b(x,1.4,z,.25,2.8,.28,'d4cfc4','stucco')
b(0,-.05,-6.54,2.49,.1,5.94,'c8c5af','vinyl');b(0,2.76,-6.54,2.49,.14,5.94,W,'ceil')
b(0,1.38,-9.51,2.5,2.8,.11,'544e48','trim')
# folded gate, galvanised frames and green FRP grating
for s in [-1,1]:
 x=.71*s
 b(x,1.349,0,.063,2.698,.09,'a8a797','zinc',1)
 b(s*1.066,1.36,0,.64,2.72,.047,'ccb976','grid',1)
b(0,2.489,0,1.376,.478,.052,'bbaa68','grid')
b(0,2.252,0,1.453,.07,.085,steel,'zinc')
b(0,2.848,0,2.8,.269,.196,'cac6ba','stucco')
b(0,2.185,.022,.254,.061,.067,M,'trim')
b(1.437,1.58,-.127,.144,3.16,.27,'e2dacb','stucco')
for y in [.158,.376,.586,.798,1.02]:rod((1.36,y,-.789),(1.36,y,-.06),.019,'e9dfbc','trim')
for z in [-.181,-.749]:rod((1.36,.012,z),(1.36,1.028,z),.022,'e7dcc3','trim')
walls.append([1.332,1.5,-.77,0])
stairs(1.4,-2.191,True)
# Landing edge, raised threshold, guard and open grille
b(1.374,.004,-1.518,.059,.012,1.214,'f6de83','trim')
b(3.56,-.146,-.387,4.32,.228,.778,'6f6b60','vinyl')
b(3.56,-1.68,-.324,4.32,2.91,.62,'373632','stucco')
b(3.61,-1.707,-.012,4.39,3.43,.113,'a99d86','stucco')
for x in [1.66,2.92,4.18,5.43]:b(x,-.038,-.388,.013,.016,.75,'30312c')
b(.472,1.114,0,.445,2.219,.047,'c3b571','grid',1)
b(.239,1.117,0,.043,2.234,.056,steel,'zinc')
b(-.741,1.115,-.46,.042,2.224,.913,'cabe7c','grid',1)
for z in [-.922,-.013]:b(-.741,1.115,z,.053,2.225,.042,steel,'zinc')
for y in [.04,2.198]:b(-.741,y,-.46,.052,.048,.92,steel,'zinc')
for y in [.29,1.06,1.94]:
 rod((-.721,y-.063,-.043),(-.721,y+.063,-.043),.015,steel,'brushed')
 b(-.711,y,-.096,.014,.106,.086,'929189','zinc')
b(-.703,1.035,-.797,.052,.295,.125,'898988','brushed')
rod((-.642,1.012,-.798),(-.642,1.012,-.664),.016,K)
# second landing: pale rail, sealed blue-grey floors, tactile tile on descent
zone='06 | South stair'
areas.append([-1.019,2.8,25.72,28.42,zone])
lights.append([.17,26.63])
b(.89,-.065,27.07,3.82,.13,2.7,'868f97','deck')
b(.89,2.84,27.07,3.82,.08,2.7,'dad6c9','stucco')
b(-.118,.009,25.708,1.645,.014,.229,'908778','plate')
wall(-1.014,27.07,.128,2.7)
wall(1.937,28.42,1.73,.128)
wall(1.964,25.72,1.74,.12)
for z in [27.06]:b(.89,.001,z,3.81,.003,.012,'484b4d')
for x in [.307,1.826]:b(x,.001,27.071,.01,.003,2.69,'484b4d')
white='eeede7'
def fence(x1,z1,x2,z2,count):
 for i in range(count+1):
  x=x1+(x2-x1)*i/count;z=z1+(z2-z1)*i/count
  rod((x,0,z),(x,1.122,z),.014,white,'trim')
 for y,r in [(.87,.017),(1.12,.026)]:rod((x1,y,z1),(x2,y,z2),r,white,'trim')
fence(-1.016,28.36,1.086,28.36,13)
walls.append([-1.017,1.1,28.335,28.42])
fence(2.7,25.81,2.7,27.04,7);fence(2.7,27.04,3.08,27.04,2)
walls.append([2.69,2.9,25.72,27.06])
b(2.339,.005,27.74,.312,.01,.911,'deb14b','tactile')
# Last frame: return run is below the near guardrail
for s in [-1,1]:
 z=27.066+s*.631
 for i in range(10):
  x=2.8+i*.272
  y=-(i+1)*.17 if s>0 else -3.4+i*.17
  b(x+.136,y-.044,z,.272,.088,1.237,'83888a','deck')
  b(x+.011,y+s*.085,z,.026,.171,1.237,'777e80','trim')
  b(x+(.252 if s>0 else .02),y+.003,z,.036,.006,1.233,'c9cabc','brushed')
  for k in [-1,1]:
   if i%2==0:rod((x+.025,y,z+.59*k),(x+.025,y+1.06,z+.59*k),.018,white,'trim')
 for k in [-1,1]:
  for h in [.866,1.113]:
   Y=h-.144 if s>0 else h-3.4
   rod((2.81,Y,z+.59*k),(5.535,Y-s*1.7,z+.59*k),.023,white,'trim')
b(6.1,-1.785,27.06,1.16,.17,2.66,'93999c','deck')
for i in range(16):
 z=25.8+i*.167;rod((6.622,-1.7,z),(6.622,-.595,z),.016,white,'trim')
for h in [-.595,-.8]:rod((6.622,h,25.77),(6.622,h,28.364),.023,white,'trim')
b(5.883,-1.696,26.45,.29,.008,.837,'ffbd43','tactile')
b(2.81,-.812,26.436,.084,1.59,1.212,'89864c','grid')
b(3.394,-.82,27.074,1.21,1.61,.045,'89864c','grid')
for i in range(5):
 x=2.83+i*.162
 rod((x,-.04,27.064),(x,1.108,27.064),.017,white,'trim')
for y in [.88,1.113]:rod((2.71,y,27.064),(3.48,y,27.064),.022,white,'trim')
for z in [25.718,28.42]:b(4.735,-.127,z,3.87,6.6,.12,W,'stucco')
b(4.735,2.77,27.06,3.87,.11,2.71,W,'stucco')
walls.append([2.81,6.6,25.7,28.44])

exec(Path('fifth.py').read_text('utf-8-sig'))


