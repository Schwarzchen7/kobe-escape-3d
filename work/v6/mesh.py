from build import *
from collections import defaultdict
g=dict(asset=dict(version='2.0'),scene=0,scenes=[dict(nodes=[])],nodes=[],meshes=[],accessors=[],bufferViews=[],images=[],textures=[],materials=[])
buf=bytearray()
def put(data):
 i=len(g['bufferViews']);g['bufferViews'].append(dict(buffer=0,byteOffset=len(buf),byteLength=len(data)));buf.extend(data);buf.extend(bytes(-len(buf)%4));return i
def acc(a):
 i=len(g['accessors'])
 if a.ndim==1:
  a=a.astype('<u4' if a.max()>65535 else '<u2');r=dict(bufferView=put(a.tobytes()),componentType=5125 if a.itemsize==4 else 5123,count=len(a),type='SCALAR')
 else:
  a=a.astype('<f');r=dict(bufferView=put(a.tobytes()),componentType=5126,count=len(a),type='VEC'+str(a.shape[1]),min=a.min(0).tolist(),max=a.max(0).tolist())
 g['accessors'].append(r);return i
def texture(arr):
 f=io.BytesIO();Image.fromarray(arr.clip(0,255).astype('uint8')).save(f,'JPEG',quality=88,subsampling=0)
 i=len(g['images']);g['images'].append(dict(bufferView=put(f.getvalue()),mimeType='image/jpeg'));g['textures'].append(dict(source=i));return i
mats={}
rng=np.random.default_rng(57)
def mat(t):
 if t in mats:return mats[t]
 size,rough,metal={'plate':(.43,.435,.57),'iron':(.77,.5,.48),'brushed':(.51,.31,.77),'zinc':(.32,.52,.63),'trim':(.6,.42,.2),'vinyl':(.83,.5,.05),'carpet':(.5,.98,0),'mat':(.29,.8,0),'rubber':(.31,.88,0),'loop':(.24,.92,0),'ceil':(.607,.84,0),'grid':(.32,.55,.1),'paper':(.31,.86,0),'glass':(1,.12,.25),'glassdark':(.5,.15,.4),'keys':(.44,.6,0),'stucco':(.6,.86,0)}.get(t,(.4,.63,.02))
 N=512 if t in ['plate','iron','vinyl','stucco','loop','carpet','grid','ceil'] else 256
 y,x=np.indices((N,N))/N
 def noise(k,j=None):
  a=rng.normal(0,1,(k,j or k));p=np.pad(a,1,mode='wrap')
  return np.array(Image.fromarray(p.astype('float32')).resize((N,N),Image.Resampling.BICUBIC,box=(1,1,p.shape[1]-1,p.shape[0]-1)))
 n=noise(N);v=noise(9);u=noise(39);fine=noise(112)
 a=247+2*n+v*1.5;ht=n*.015;rgb=None
 if t=='plate':
  X=x*10;Y=y*10;U=(X+Y)%1-.5;V=(X-Y)%1-.5
  def bump(p,q):return np.clip(1.27-((p/.36)**2+(q/.077)**2),0,1)
  r=bump(U,V)+bump((V+1)%1-.5,(U+1)%1-.5)
  a=221+v*9+u*6+fine*5+n*8+r*36;ht=r*1.98+.043*n+.07*fine
  a+=.91*(np.roll(r,2,0)-np.roll(r,-2,0))*85
  rgb=np.stack([a,a-8*np.maximum(v,0),a-13*np.maximum(v,0)],-1)
 if t in ['iron','zinc','brushed']:
  a=224+7*v+6*u+6*fine+7*n
  if t=='brushed':a=235+noise(256,4)*11+4*n+v*4
  if t=='zinc':a+=11*noise(60)+9*noise(25)
  ht=(a-224)*(.004 if t!='brushed' else .0018)
 if t in ('linoleum','tile501'):
  size=.5 if t=='tile501' else .45
  rough=.54 if t=='tile501' else .31
  gap=np.minimum.reduce([x,y,1-x,1-y])
  seam=np.clip((.011-gap)*195,0,1) if t=='tile501' else np.clip((.005-gap)*250,0,1)
  a=243+4*n+v*4+u*3+fine*3-seam*(155 if t=='tile501' else 39)
  ht=.018*n+.012*u-seam*.6
 if t=='slate':
  size=1.4;rough=.74;a=217+8*noise(16,3)+v*6+fine*5+n*4;ht=.035*fine
 if t=='tactile':
  size=.31;r=np.hypot((x*6)%1-.5,(y*6)%1-.5);ht=np.clip((.34-r)*15,0,2);a=207+ht*19+n*6
 if t=='deck':
  size=1.26;rough=.34;a=242+6*n+u*3+v*3;ht=.015*n+.014*u
 if t=='vinyl':
  spots=np.clip((fine+u*.4-1.25)*.7,0,1)
  a=237-29*spots+6*n+6*fine+v*3+10*np.cos(2*np.pi*x*136);ht=.039*fine+.032*n+.022*np.cos(2*np.pi*x*136)
 if t=='stucco':a=244+n*5+v*2+u*2+fine*6;ht=.068*fine+.039*n+.09*u
 if t=='ceil':
  a=249+3*n-45*(np.minimum(x,y)<.004)-29*((x*65%1<.16)&(y*65%1<.16));ht=.065*n-.59*(np.minimum(x,y)<.004)
 if t in ['loop','mat','carpet','rubber']:
  a=216+18*n+22*fine+7*u;ht=.18*n+.24*fine
  if t=='carpet':a+=11*noise(6,132)+9*np.sin(2*np.pi*x*102)-26*(np.minimum(x,y)<.005)
  if t=='loop':a+=30*n+16*u
  if t=='mat':a+=20*np.cos(x*2*np.pi*46)
 if t=='grid':
  X=x*8%1;Y=y*8%1;d=np.minimum.reduce([X,Y,1-X,1-Y]);a=239+6*n-48*(d>.049)-121*(d>.091)-51*(d>.155);ht=-np.clip((d-.05)*12,0,1)*2.
 if t=='keys':a=48+36*((x*15%1>.11)&(y*15%1>.12))+70*((x*15%1>.43)&(x*15%1<.58)&(y*15%1>.3)&(y*15%1<.53))
 if t.startswith(('B4','B5','office')) or t=='paper':
  im=Image.new('RGB',(256,256),'#fcfbf7');d=ImageDraw.Draw(im)
  if t=='paper':
   d.rectangle((21,22,232,55),'#39567b')
   for j in range(75,210,12):d.line((25,j,random.randrange(157,236),j),'#797c7e',3)
  else:d.text((128,128),t if t[0]=='B' else '教員室'+t[-1],font=ImageFont.truetype('C:/Windows/Fonts/msgothic.ttc',58),anchor='mm',fill='#172439')
  rgb=np.asarray(im)
 if t in ('CANS','PET BOTTLES','OTHERS','5'):
  im=Image.new('RGB',(256,256),'#191c20' if t=='5' else '#fafafa')
  dr=ImageDraw.Draw(im)
  dr.text((128,128),t,font=ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf',182 if t=='5' else 235//len(t)*5//3),anchor='mm',fill='#ffbf73' if t=='5' else '#18191a')
  rgb=np.asarray(im)
 if t in ('way','hydrant'):
  im=Image.new('RGB',(768,208),'#fffef9');d=ImageDraw.Draw(im)
  if t=='way':
   d.text((380,69),'B407～B425・A棟・L棟・M棟',font=ImageFont.truetype('C:/Windows/Fonts/msgothic.ttc',60),anchor='mm',fill='#231f1b')
   d.text((554,153),'国際文化学研究科',font=ImageFont.truetype('C:/Windows/Fonts/msgothic.ttc',44),anchor='mm',fill='#231f1b')
  else:d.text((384,102),'消　火　栓',font=ImageFont.truetype('C:/Windows/Fonts/msgothic.ttc',125),anchor='mm',fill='#ab2222')
  rgb=np.asarray(im)
 if rgb is None:rgb=np.repeat(a[:,:,None],3,axis=2)
 p=dict(baseColorTexture=dict(index=texture(rgb)),metallicFactor=metal,roughnessFactor=rough)
 m=dict(name=t,pbrMetallicRoughness=p)
 if t=='signal':m['emissiveFactor']=[.97,.012,.002]
 if t=='light':m['emissiveFactor']=[1,.984,.916]
 if t=='glass':m.update(alphaMode='BLEND',doubleSided=True);p['baseColorFactor']=[1,1,1,.22]
 if t not in ['light','night','glass','paper','keys','glassdark'] and not t.startswith(('B4','B5','office')):
  L=np.stack([np.roll(ht,1,1)-np.roll(ht,-1,1),np.roll(ht,-1,0)-np.roll(ht,1,0),np.ones_like(ht)],-1)
  L/=np.linalg.norm(L,axis=-1)[...,None];m['normalTexture']=dict(index=texture(127.5+L*127.5))
 idx=len(mats);mats[t]=(idx,size);g['materials'].append(m);return idx,size
groups=defaultdict(list)
def add(zone,t,p,n,c,uv,ind):
 rgb=np.broadcast_to((np.array(list(bytes.fromhex(c)))/255)**2.2,p.shape)
 groups[zone,t].append((np.hstack([p,np.broadcast_to(n,p.shape),rgb,uv/mat(t)[1]]),ind))
from functools import lru_cache
@lru_cache(None)
def patch(U,V):
 i,j=np.indices((U+1,V+1));a=(i[:-1,:-1]*(V+1)+j[:-1,:-1]).reshape(-1,1);ind=(a+np.array([0,V+1,V+2,0,V+2,1])).flatten()
 return i.flatten()/U-.5,j.flatten()/V-.5,ind
for x,y,z,w,h,d,c,t,zone in B:
 center=np.array([x,y,z]);dims=np.array([w,h,d])
 if t=='paint' and c==M:t='trim'
 if t=='paint' and c in ('d9d2c5','ded8cb','cac7b8','dcd8c9'):t='trim'
 if t=='paint' and c in ('e4dacc',W):t='stucco'
 spacing=.205 if zone.startswith('5F') else .125 if zone.startswith('13') else .165
 if min(dims)<.08 and sorted(dims)[1]<.2:spacing=.32
 for a in range(3):
  u,v=(a+1)%3,(a+2)%3;U,V=[max(1,int(np.ceil(dims[k]/spacing))) for k in (u,v)]
  i,j,ind=patch(U,V)
  for s in [-1,1]:
   if t=='glass' and (a!=np.argmin(dims) or s!=1):continue
   n=np.eye(3)[a]*s;p=np.tile(center+dims*n*.5,(len(i),1));p[:,u]+=i*dims[u]*s;p[:,v]+=j*dims[v]
   uv=np.column_stack([p[:,2 if a==0 else 0],-p[:,1] if a!=1 else p[:,2]])
   if t.startswith(('B4','B5','office')):uv=np.column_stack([.2+s*(p[:,0]-x),.2-2.67*(p[:,1]-y)])
   if t in ('CANS','PET BOTTLES','OTHERS','5','hydrant') and zone.startswith('5F'):
    uv=np.column_stack([.2+.4*s*((p[:,0]-x)/w if a==2 else -(p[:,2]-z)/d),.2-.4*(p[:,1]-y)/h])
   if t=='way':uv=np.column_stack([.2+s*(p[:,0]-x)*.4/w,.2-(p[:,1]-y)*.4/h])
   if t=='hydrant' and not zone.startswith('5F'):uv=np.column_stack([.2+(p[:,2]-z)*.4/d,.2-(p[:,1]-y)*.4/h])
   if t=='paper':uv=np.column_stack([.155+(p[:,0]-x if w>d else p[:,2]-z)*.31/max(w,d),.155-(p[:,1]-y)*.31/h])
   if t=='keys':uv-=np.array([x-.22,z-.065])
   add(zone,t,p,n,c,uv,ind)
for A1,A2,h,d,c,t,zone in beams:
 a=np.array(A1);b=np.array(A2);L=np.linalg.norm(b-a);e=(b-a)/L
 v=np.cross(e,[0,0,1] if abs(e[2])<.99 else [1,0,0]);v/=np.linalg.norm(v);r=np.cross(e,v)
 if d:
  # Sloping stringers and sheet steel
  capNormal=e
  # Generate stair panels by extruding a vertical edge, with plumb cuts at both landings.
  if zone.startswith(('13','5F | 15')) and h>.1 and abs(e[1])>.1:
   capNormal=np.array([e[0],0.,e[2]]);capNormal/=np.linalg.norm(capNormal)
   v=np.array([0.,-1.,0.]);r=np.cross(capNormal,v)
  corners=np.array([v*h/2+r*d/2,-v*h/2+r*d/2,-v*h/2-r*d/2,v*h/2-r*d/2])
  for k in range(4):
   p0=corners[k];p1=corners[(k+1)%4];normal=np.cross(p1-p0,e);normal/=np.linalg.norm(normal)
   I,J,ind=patch(max(1,int(np.linalg.norm(p1-p0)*6)),max(1,int(L*6)))
   pp=a+p0+(I+.5)[:,None]*(p1-p0)+(J+.5)[:,None]*(b-a)
   add(zone,t,pp,normal,c,np.column_stack([I*np.linalg.norm(p1-p0),J*L]),ind)
  for s in [-1,1]:add(zone,t,(a if s<0 else b)+corners[::s],capNormal*s,c,np.array([[0,0],[h,0],[h,d],[0,d]]),np.array([0,1,2,0,2,3]))
 else:
  i,j,ind=patch(12,max(1,int(L*3)));n=v*np.cos(i*2*np.pi)[:,None]+r*np.sin(i*2*np.pi)[:,None]
  pp=a+(j+.5)[:,None]*(b-a)+n*h;add(zone,t,pp,n,c,np.column_stack([i*2*np.pi*h,j*L]),ind)
  for s in [-1,1]:
   ang=s*np.arange(12)*np.pi/6;rim=np.outer(np.cos(ang),v)+np.outer(np.sin(ang),r);cap=(a if s<0 else b)+h*rim
   add(zone,t,cap,s*e,c,cap[:,:2],np.array([[0,j,j+1] for j in range(1,11)]).flatten())
# Rounded, gently curved upholstered cushions. Each face is a regular patch.
for x,y,z,w,h,d,c,s,back,turned in cushions:
 dims=np.array([w,h,d]);rounding=np.array([.095,.092,.029] if back else [.065,.034,.059])
 for a in range(3):
  u,v=(a+1)%3,(a+2)%3
  I,J,ind=patch(8 if u==0 else 6,8 if v==0 else 6)
  for side in (-1,1):
   P=np.zeros((len(I),3));P[:,a]=side*.5;P[:,u]=side*.5*np.sin(I*np.pi);P[:,v]=.5*np.sin(J*np.pi)
   P*=dims
   core=dims/2-rounding;Q=np.clip(P,-core,core)
   delta=(P-Q)/rounding;delta/=np.linalg.norm(delta,axis=1)[:,None]
   P=Q+delta*rounding;N=delta/rounding
   if back:
    P[:,2]+=s*(.133*P[:,1]-.96*P[:,0]**2)
    N[:,0]+=s*1.92*P[:,0]*N[:,2];N[:,1]-=s*.133*N[:,2]
   N/=np.linalg.norm(N,axis=1)[:,None]
   tex=P[:,[u,v]]
   if turned:
    P=P[:,[2,1,0]]*[1,1,-1];N=N[:,[2,1,0]]*[1,1,-1]
   add('5F | 18 B501','mat',P+[x,y,z],N,c,tex,ind)
# Sloped lids, recessed openings and folded liners in the lift lobby.
for X,Z,C,side,kind in lids:
 def binFace(P,col,material='trim'):
  P=np.array(P)
  if side:P=P[:,[2,1,0]]*[1,1,-1]
  n=np.cross(P[1]-P[0],P[2]-P[0]);n=n/np.linalg.norm(n)
  add('5F | 27 Lift',material,P+[X,0,Z],n,col,P[:,[2 if side else 0,1]],np.array([0,1,2,0,2,3]))
 bot=[[-.237,.797,.219],[.237,.797,.219],[.237,.797,-.219],[-.237,.797,-.219]]
 top=[[-.196,1.013,.111],[.196,1.013,.111],[.196,1.013,-.197],[-.196,1.013,-.197]]
 for j in range(4):binFace([bot[j-1],bot[j],top[j],top[j-1]],C)
 binFace(top,C)
 def liner(angle):
  p,q=np.sin(angle),np.cos(angle);r=.23/(abs(p)**10+abs(q)**10)**.1
  return [[p*(r+y),h,q*(r+y)] for y,h in [(.017+.006*np.sin(angle*23),.569+.021*np.sin(angle*5)+.009*np.sin(angle*12)),(.014+.006*np.cos(angle*19),.655),(.008,.733)]]
 for j in range(64):
  l,r=liner(j*np.pi/32),liner((j+1)*np.pi/32)
  for k in [0,1]:binFace([l[k],r[k],r[k+1],l[k+1]],'edebe3' if side else '217bc7','vinyl')
 def slot(a,b,h,dy,col):
  dz=.623 if col=="535453" else .626
  binFace([[a,h,dz-.5*h],[b,h,dz-.5*h],[b,h+dy,dz-.5*(h+dy)],[a,h+dy,dz-.5*(h+dy)]],col,'rubber')
 slot(-.164,.164,.83,.153,'535453')
 if kind=='CANS':
  for j in range(17):
   a=(.066**2-((j-8)*.0074)**2)**.5
   slot(-a,a,.84+j*.0074,.008,'131419')
 else:slot(-.142,.142,.847,.113,'212323')
def shade(rows,zone):
 p=rows[:,:3];n=rows[:,3:6];x,y,z=p.T
 dist=np.minimum.reduce([(x-X)**2+(z-Z)**2 for X,Z in (lights if zone.startswith('5F') else lights4)])
 fade=np.clip(1-(y/3.1),0,1)
 L=.31+(.57+.39*(1-fade))*np.exp(-dist/(1.54+3*fade))
 L+=.12*np.maximum(0,n[:,1]);L*=1-.21*(z>25.65)
 if zone.startswith('13'):
  L=.14+.73*np.exp(-((x+.13)**2+(z+3.5)**2+(y-2.96)**2*.33)/3.7)+.46*np.exp(-((x-.22)**2+z*z)/2.65)+.34*np.exp(-((x-2.52)**2+(y-2.8)**2+(z+2.34)**2)/4.)
  L+=.43*np.exp(-((x-.05)**2+(z+6.5)**2*.35)/2.9)
  L*=np.clip(.84+y*.124,.44,1.2)
  L*=1+.145*n[:,1]-.095*n[:,0]
 else:
  L*=1+.095*n[:,1]+.05*n[:,2]-.08*n[:,0]
 # local contact occlusion, measured from the surface along the normal
 ao=np.ones(len(p));q=p+n*.052
 for X,Y,Z,w,h,d,col,tt,zn in B:
  if zn!=zone or tt in ('light','glass') or max(w*h,h*d,w*d)<.023:continue
  radius=min(.38,.115+.16*sorted([w,h,d])[1])
  sel=(np.abs(q[:,0]-X)<w*.5+radius)&(np.abs(q[:,1]-Y)<h*.5+radius)&(np.abs(q[:,2]-Z)<d*.5+radius)
  ids=np.flatnonzero(sel)
  if not len(ids):continue
  j=p[ids]-[X,Y,Z];dim=np.array([w,h,d])*.5
  behind=(j*n[ids]).sum(1)>=(np.abs(n[ids])*dim).sum(1)-.001
  dist2=(np.maximum(np.abs(q[ids]-[X,Y,Z])-dim,0)**2).sum(1)
  contrib=np.where(behind,0,.47*np.maximum(1-np.sqrt(dist2)/radius,0)**1.75)
  ao[ids]*=1-contrib
 rows[:,6:9]*=(L*np.maximum(.2,ao))[:,None]
for zone in dict.fromkeys(k[0] for k in groups):
 prim=[]
 for (zn,t),batch in groups.items():
  if zn!=zone:continue
  offset=0;indices=[]
  for data,ii in batch:indices.append(ii+offset);offset+=len(data)
  a=np.concatenate([e[0] for e in batch])
  if t not in ('night','glass','light','signal'):shade(a,zone)
  if zone.startswith('5F'):
   a[:,[0,2]]=np.column_stack((a[:,2],-a[:,0]-.85))
   a[:,1]+=3.5
   a[:,[3,5]]=np.column_stack((a[:,5],-a[:,3]))
  prim.append(dict(attributes=dict(POSITION=acc(a[:,:3]),NORMAL=acc(a[:,3:6]),COLOR_0=acc(a[:,6:9].clip(0,1)),TEXCOORD_0=acc(a[:,9:])),material=mats[t][0],indices=acc(np.concatenate(indices))))
 idx=len(g['nodes']);g['scenes'][0]['nodes'].append(idx);g['nodes'].append(dict(name=zone,mesh=idx));g['meshes'].append(dict(name=zone,primitives=prim))
g['buffers']=[dict(byteLength=len(buf))]
js=json.dumps(g,separators=(',',':')).encode();js+=b' '*(-len(js)%4)
glb=struct.pack('<4s4I',b'glTF',2,28+len(js)+len(buf),len(js),0x4e4f534a)+js+struct.pack('<2I',len(buf),0x004e4942)+buf
(out/'Kobe-4F-5F.glb').write_bytes(glb)
Path('meta.json').write_text(json.dumps([walls4,areas4,walls,areas]))
print(len(glb),len(B),len(beams))


