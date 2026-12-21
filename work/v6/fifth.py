# Coordinates match the sketch, u points right, v points down. See mesh.py for world transform.
walls4,areas4,lights4=walls,areas,lights
walls=[];areas=[];lights=[]
zinc='bbb8b1'; frame='928e84';char='494749'
zone='5F | 15 Exterior stair'
areas.append([0,2.74,-1.15,1.4,zone])
b(1.37,-.038,.125,2.74,.077,2.55,'84736c','plate')
b(1.37,2.948,.125,2.86,.1,2.7,'807464','zinc')
for j in range(20):
 b(j*.14,2.882,.125,.047,.052,2.69,'837965','iron')
for v in [-1.08,1.32]:
 b(1.37,2.78,v,2.81,.16,.09,coal,'iron')
for u in [.04,2.67]:
 b(u,1.42,-1.096,.1,2.84,.1,iron,'iron',1)
# Solid lower parapets and open upper rails
def parap(u1,v1,u2,v2):
 b((u1+u2)/2,.465,(v1+v2)/2,abs(u1-u2)+.044,.864,abs(v1-v2)+.044,'564b45','iron',1)
 rod((u1,1.084,v1),(u2,1.084,v2),.027,iron)
 for t in np.linspace(0,1,4):
  X=u1+(u2-u1)*t;Z=v1+(v2-v1)*t
  rod((X,0,Z),(X,1.08,Z),.022,iron)
parap(.035,1.37,.035,-1.105);parap(.04,-1.11,2.67,-1.11);parap(1.304,1.37,2.67,1.37)
b(1.296,.462,1.39,.064,.924,.064,'564b45','iron')
b(1.76,.012,.04,1.81,.023,1.54,'444447','loop')
b(.686,.005,1.37,1.21,.014,.048,'ddc58c','brushed')
for u,X in [(.044,.035),(1.278,1.304)]:
 rod((X,1.084,1.37),(u,1.035,1.4),.027,iron)
for u in [.044,1.278]:
 for f in np.linspace(0,1,6):
  y=-1.75*f;v=1.4+2.65*f
  rod((u,y-.12,v),(u,y+1.04,v),.024,iron)
 for y in [1.035,.45]:rod((u,y,1.4),(u,y-1.75,4.05),.026,'806957')
bar((.044,.4,1.4),(.044,-1.35,4.05),.92,.05,iron)
b(.045,-1.32,4.63,.045,.87,1.18,iron,'iron')
rod((.045,-.715,4.05),(.045,-.715,5.215),.023,iron)
for v in [4.08,5.2]:
 rod((.045,-1.75,v),(.045,-.715,v),.022,iron)
rod((1.278,-.715,4.05),(1.41,-.715,4.05),.029,iron)
b(1.33,2.81,4.1,2.66,.16,.15,iron,'iron')
lights.append([2.73,0])
# Metal double door, one leaf held open
wall(2.74,-.987,.135,.325);wall(2.74,1.174,.135,.452)
b(2.74,2.51,.06,.15,.58,1.78)
for v in [-.82,.94]:
 b(2.74,1.12,v,.16,2.24,.085,zinc,'brushed')
for y in [2.21,.021]:b(2.74,y,.06,.16,.061,1.82,zinc,'brushed')
b(2.74,1.1,-.411,.01,2.18,.806,'88979c','glass',True)
for v in [-.761,-.041]:b(2.74,1.11,v,.097,2.21,.084,zinc,'brushed')
for y in [.081,1.04,2.14]:b(2.74,y,-.406,.098,.105,.765,zinc,'brushed')
b(2.25,1.102,.903,.94,2.16,.01,'88979c','glass',True)
for u in [1.802,2.69]:b(u,1.1,.903,.084,2.18,.079,zinc,'brushed')
for y in [.081,1.04,2.14]:b(2.25,y,.903,.91,.107,.08,zinc,'brushed')
rod((1.91,.86,.805),(1.91,1.23,.805),.024,zinc,'brushed')
for y in [.86,1.23]:rod((1.91,y,.805),(1.91,y,.906),.02,zinc,'brushed')
zone='5F | 16 Corridor'
area(8.62,.125,11.76,2.55,'d7c8ad','linoleum')
for u in [4.21,7.22,10.23,13.24]:lamp(u,.06)
# Corridor continuation is scenery only
areas.append([14.45,14.53,-1.15,1.4,zone])
b(17.57,-.05,.125,6.14,.1,2.55,'d7c8ad','linoleum')
b(17.57,2.85,.125,6.14,.1,2.55,A,'ceil')
wall(13.02,-1.15,15.24,.12);wall(17.545,1.4,6.19,.12);wall(20.64,.125,.12,2.55)
for u in [16.25,19.26]:lamp(u,.06)
for u in [7.35,9.39,11.43,13.47,15.51,17.55,19.59]:
 b(u,1.78,-1.079,1.68,1.32,.03,'010101','night')
 for a in [-.86,0,.86]:b(u+a,1.78,-1.049,.047,1.38,.067,zinc,'brushed')
 for y in [1.1,1.49,2.46]:b(u,y,-1.043,1.77,.055,.085,zinc,'brushed')
for u in [8.23,11.85,15.51,19.25]:
 wall(u,1.257,.385,.28)
 b(u,2.66,.1,.4,.29,2.55,W,'stucco')
b(17.8,1.1,1.316,1.46,2.2,.064,'aaa99f','trim')
b(17.8,1.57,1.271,.78,.67,.035,'363c40','glassdark')
# Classroom north partition, both sliding doors parked in their pockets
for a,e in [(2.74,4.37),(5.63,12.79),(14.05,14.45)]:
 wall((a+e)*.5,1.4,e-a,.13)
for u,s in [(5,1),(13.42,-1)]:
 b(u,2.515,1.4,1.26,.57,.14)
 for i in [-1,1]:b(u+.606*i,1.105,1.4,.074,2.21,.21,frame,'brushed')
 b(u,2.218,1.4,1.28,.07,.21,frame,'brushed')
 b(u,.013,1.4,1.25,.024,.28,zinc,'brushed')
 p=u+s*1.133
 b(p,1.085,1.277,1.14,2.17,.087,'a5a49e','trim',True)
 b(p,1.534,1.22,.844,.843,.045,frame,'brushed')
 b(p,1.534,1.186,.769,.768,.026,'313b42','glassdark')
 rod((p-.449*s,.82,1.16),(p-.449*s,1.22,1.16),.022,K)
 b(u,2.382,1.311,.428,.178,.049,'55524c','brushed')
 b(u,2.382,1.281,.4,.15,.018,A,'B501')
 b(u,2.27,1.523,2.45,.14,.095,frame,'brushed')
# Umbrella rack, sanitizer and fire cabinet
b(3.523,.114,1.135,1.04,.089,.342,'555358','rubber',True)
for j in range(3):
 for i in range(8):
  u=3.086+i*.121;v=1.006+j*.127
  rod((u,.15,v),(u,.32+.081*j,v),.055,'d2ccc1','trim')
  rod((u,.32+.081*j,v),(u,.325+.081*j,v),.039,K)
b(6.908,.956,1.145,.377,.031,.31,A,'trim')
b(6.913,1.086,1.146,.136,.226,.115,A)
b(6.913,1.09,1.079,.128,.098,.015,'3279be')
rod((6.91,1.19,1.146),(6.91,1.267,1.146),.017,A)
rod((6.91,1.264,1.146),(6.83,1.264,1.146),.016,A)
b(6.914,1.403,1.305,.27,.314,.023,A,'paper')
b(7.598,.911,1.269,.798,1.822,.137,'e3d5b9','trim',True)
b(7.594,.906,1.193,.755,1.759,.021,'d8ceb7','trim')
b(7.6,1.248,1.175,.406,.111,.015,W,'hydrant')
for u,t in [(7.472,'signal'),(7.726,'trim')]:
 rod((u,1.605,1.188),(u,1.605,1.108),.078,'d63424',t)
# 27 elevator lobby
zone='5F | 27 Lift'
area(4.07,-2.55,2.66,2.8,'d6c5a8','linoleum');lamp(4.12,-2.408,True)
wall(2.74,-2.55,.124,2.81);wall(4.07,-3.95,2.78,.134)
wall(5.458,-3.585,.126,.73);wall(5.458,-1.65,.126,1.00)
b(5.458,2.52,-2.685,.126,.56,1.07,W,'stucco')
b(4.29,1.784,-3.869,1.115,1.593,.052,'000000','night')
for u in [3.715,4.864]:b(u,1.788,-3.833,.067,1.658,.108,zinc,'brushed')
for y in [.994,1.55,2.592]:b(4.29,y,-3.834,1.196,.061,.118,zinc,'brushed')
b(4.29,.941,-3.787,1.264,.054,.24,A,'trim')
for v in [-3.461,-1.915]:b(5.305,1.135,v,.203,2.27,.145,'b8aa85','brushed',True)
b(5.304,2.254,-2.686,.204,.143,1.68,'c3b89d','brushed')
for s in [-1,1]:b(5.35,1.094,-2.685+s*.795,.075,2.188,.46,'e4b554','trim')
b(5.317,.012,-2.688,.27,.026,1.413,zinc,'brushed')
# Walkable elevator cab behind 5F | 27 Lift doorway
zone='5F | EV'
area(6.38,-2.685,1.96,1.87,'3a3d42','rubber')
lamp(6.38,-2.685,True)
wall(7.36,-2.685,.12,1.92,'d2cabd')
wall(6.38,-3.62,1.96,.12,'d2cabd')
wall(6.38,-1.75,1.96,.12,'d2cabd')
# Brushed stainless wrap-around handrails
rod((5.58,.90,-3.48),(7.18,.90,-3.48),.022,'cfd3d6','brushed')
rod((7.18,.90,-3.48),(7.18,.90,-1.89),.022,'cfd3d6','brushed')
rod((7.18,.90,-1.89),(5.58,.90,-1.89),.022,'cfd3d6','brushed')
# Rear framed mirror on back east wall
b(7.27,1.48,-2.685,.03,1.38,.78,'9ea4aa','brushed')
b(7.245,1.48,-2.685,.012,1.28,.68,'35424f','glassdark')
# Illuminated elevator interior control panel on front-south jamb
b(5.56,1.18,-1.88,.22,.72,.04,'9ca2a8','brushed')
b(5.56,1.42,-1.906,.14,.11,.012,'1c2128','trim')
b(5.56,1.42,-1.916,.07,.07,.008,'f2b755','5')
for r_idx in range(3):
 for c_idx in range(2):
  b(5.52+c_idx*.08,1.28-r_idx*.09,-1.908,.038,.038,.012,'e0ddd2','trim')
b(5.56,.96,-1.908,.044,.044,.014,'ff2d12','signal')
zone='5F | 27 Lift'
b(5.367,1.52,-1.556,.08,.971,.233,'aaaaa2','brushed')
b(5.317,1.804,-1.556,.026,.242,.185,A,'5')
for y in [1.18,1.34]:
 rod((5.336,y,-1.556),(5.287,y,-1.556),.055,K)
 rod((5.281,y,-1.556),(5.276,y,-1.556),.04,'c3c4b7','trim')
# Three bins and liners, two along north wall, one at west
lids=[]
def recycle(u,v,c,t,side=False):
 def part(a,y,z,w,h,d,C,T='trim',solid=False):
  if side:b(u+z,y,v-a,d,h,w,C,T,solid)
  else:b(u+a,y,v+z,w,h,d,C,T,solid)
 part(0,.334,0,.447,.641,.442,c,'trim',True)
 part(0,.667,0,.483,.164,.461,'e8e4d9' if side else '2474c9','vinyl')
 part(0,.759,0,.513,.086,.502,c)
 lids.append((u,v,c,side,t))
 part(0,.392,.225,.31,.145,.009,c,t)
recycle(4.144,-3.51,'a1b684','CANS');recycle(4.743,-3.51,'d78c65','PET BOTTLES')
recycle(3.087,-1.585,'dfbe80','OTHERS',True)
rod((3.654,.05,-3.63),(3.654,.526,-3.63),.092,'bf2018','trim')
rod((3.654,.514,-3.63),(3.654,.621,-3.63),.032,zinc)
b(3.654,.598,-3.633,.225,.035,.071,'bd3025')
b(3.654,.297,-3.537,.118,.187,.012,A,'paper')
b(3.126,.025,-3.138,.34,.05,.309,frame,'trim',True)
rod((3.126,.043,-3.138),(3.126,1.262,-3.138),.021,'d6c5ac')
b(3.126,1.2,-3.138,.427,.249,.027,A,'paper')
zone='5F | 18 B501'
area(9.125,7.325,10.65,11.85,'bcae95','linoleum')
# The raised floor stops at the two recessed entrance pads.
b(9.125,.05,8.35,10.65,.10,9.8,'ccc2ae','tile501')
b(8.82,.05,2.425,5.68,.1,2.05,'ccc2ae','tile501')
for u,sign in [(5.98,1),(11.66,-1)]:
 b(u,.053,2.45,.03,.106,2.02,frame,'brushed')
 b(u+sign*.03,.102,2.45,.035,.006,2.02,'d2c2a5','trim')
for a,e in [(3.85,5.98),(11.66,14.39)]:
 b((a+e)/2,.053,3.45,e-a,.106,.024,frame,'brushed')
 b((a+e)/2,.102,3.484,e-a,.006,.036,'d2c2a5','trim')
for u in [3.876,14.374]:b(u,.15,8.35,.025,.1,9.8,'6d635b','trim')
b(9.125,.15,13.17,10.53,.1,.03,'6d635b','trim')
wall(3.8,7.325,.13,11.85);wall(14.45,7.325,.13,11.85);wall(9.125,13.25,10.78,.134)
# Beams and services
for u in [6.51,11.75]:
 b(u,2.625,7.325,.334,.35,11.72,W,'stucco')
 for v in [1.646,12.991]:wall(u,v,.336,.368)
for u in [5.09,7.975,10.36,13.06]:
 for v in [2.77,5.35,7.98,10.91]:lamp(u,v,True)
for u in [6.98,11.223]:
 b(u,2.66,7.625,.56,.28,1.742,'ddd9ca','trim')
 for i in range(9):b(u-.195+.048*i,2.511,7.625,.021,.018,1.49,'75756d','trim')
for y in [2.51,2.603]:
 rod((3.93,y,1.62),(14.326,y,1.62),.036,'d8d2c5','trim')
for u in [4.041,6.836,11.524,14.183]:
 rod((u,.009,1.615),(u,2.627,1.615),.042,'e1dccd','trim')
 b(u,.145,1.616,.175,.294,.211,'dddacb','trim')
 b(u,1.913,1.597,.336,.67,.258,'e3dcca','trim')
 b(u,1.921,1.738,.288,.603,.033,'dcd7c7','trim')
b(9.07,2.438,7.625,.433,.174,.373,A,'trim')
rod((9.07,2.5,7.625),(9.07,2.79,7.625),.048,zinc)
rod((9.25,2.431,7.579),(9.33,2.431,7.579),.055,'23292e','glassdark')
for i in range(9):b(8.93+i*.023,2.436,7.814,.013,.069,.012,K)
# Black night windows, blinds and pleated curtain fabric
def curtain(u,v,w,h=2.36,bottom=.13):
 for i in range(12):
  z=v-.031*np.cos(i*np.pi*.5)
  b(u+(i-5.5)*w/12,bottom+h/2,z,w/12+.007,h,.069,['126b60','1c8270','28937d','216c64'][i%4],'mat')
for u in [5.21,7.618,10.632,13.04]:
 window(u,13.124,2.386)
 b(u,.739,13.073,2.407,.073,.218,zinc,'trim')
 rod((u-1.295,2.565,12.988),(u+1.295,2.565,12.988),.023,zinc)
 for s in [-1,1]:curtain(u+.995*s,12.941,.407,1.85,.697)
 if u>12 or u<6:
  for i in range(21):b(u,2.484-i*.057,13.031,1.766,.054,.028,'c4c5b3','vinyl')
for u in [5.976,12.465]:curtain(u,1.765,.339,2.23,.24)
# West chalkboard, east pull-down screen
b(3.917,1.557,7.625,.095,1.461,5.913,frame,'brushed')
b(3.976,1.557,7.625,.034,1.386,5.833,'235646','slate')
b(4.02,.83,7.625,.237,.054,5.914,zinc,'brushed')
b(4.044,.889,6.94,.102,.056,.239,'aa6639','mat')
for i in range(4):b(4.067,.87,6.28+i*.12,.018,.018,.083,[A,'ebce70','be7275',A][i])
b(14.317,2.512,7.625,.135,.165,4.72,frame,'trim')
b(14.26,1.583,7.625,.031,1.751,4.58,'edebeb','vinyl')
b(14.253,.696,7.625,.063,.048,4.66,K)
# Sink in the lower entrance area with basin, faucet, drain and vanity.
b(4.159,.341,2.57,.535,.678,.861,'e1dacb','trim',True)
b(4.433,.324,2.57,.027,.57,.792,'f3f1e6','trim')
b(4.459,.536,2.57,.041,.024,.181,frame,'brushed')
b(4.185,.69,2.57,.632,.057,.961,A,'trim')
b(4.226,.721,2.57,.425,.014,.668,'b5bfbb','trim')
for u in [3.961,4.482]:b(u,.753,2.57,.114,.087,.943,A,'trim')
for v in [2.165,2.975]:b(4.22,.753,v,.445,.087,.134,A,'trim')
rod((4.16,.725,2.57),(4.16,.733,2.57),.035,K,'brushed')
rod((3.993,.78,2.55),(3.993,1.036,2.55),.022,zinc,'brushed')
rod((3.993,1.023,2.55),(4.171,1.023,2.55),.021,zinc,'brushed')
rod((4.17,1.023,2.55),(4.17,.977,2.55),.021,zinc,'brushed')
rod((4.01,.789,2.886),(4.01,.958,2.886),.05,'64ad94','trim')
b(4.014,.973,2.886,.104,.031,.042,A)
# Box beside the opposite door
b(14.095,.31,2.57,.489,.62,.827,'d3c3aa','vinyl',True)
b(14.095,.636,2.57,.515,.049,.846,'e2d3ba','trim')
b(13.84,.412,2.57,.022,.083,.231,K,'trim')
# Furniture after this point rests on the raised floor.
startB,startR=len(B),len(beams)
walls.extend([[3.86,4.002,4.65,10.6],[14.235,14.4,5.28,9.97],[3.86,14.39,12.87,13.25]])
# Mobile whiteboard
for u in [8.11,10.145]:
 rod((u,.103,1.881),(u,1.812,1.881),.022,frame)
 b(u,.084,1.881,.073,.069,.533,frame,'brushed')
 for v in [1.68,2.08]:rod((u-.025,.049,v),(u+.025,.049,v),.047,K)
b(9.131,1.47,1.881,2.011,1.06,.08,frame,'trim',True)
b(9.131,1.47,1.932,1.957,1.008,.029,A,'trim')
b(9.131,.91,1.938,2.023,.049,.167,frame,'brushed')
b(8.987,.956,1.947,.164,.046,.072,'235593')
# AV rack, service cabinet, cases and power trunking
b(6.351,.625,2.077,.641,1.25,.6,A,'trim',True)
b(6.351,.644,2.394,.543,1.091,.036,'1f2429','glassdark')
b(6.141,.625,2.421,.038,.151,.029,K)
for y in [.366,.817,.983]:
 b(6.365,y,2.415,.398,.072,.012,'27282b','iron')
 b(6.479,y,2.423,.025,.012,.009,'87b94a')
for i in range(4):
 rod((6.203,1.273+i*.011,2.072),(6.472,1.273+i*.011,2.072),.018,'356992','mat')
for u in [6.742,7.052]:
 b(u,.136,1.997,.295,.272,.314,'bc8f64','vinyl',True)
 b(u,.274,1.997,.055,.009,.304,'dbc497')
# Each island combines four two-seat desks. The long axis runs towards the windows.
def desk501(u,v,turned=False,scale=1):
 def piece(a,y,c,w,h,d,C,t='trim',solid=False):
  if turned:b(u+c,y,v-a,d,h,w,C,t,solid)
  else:b(u+a*scale,y,v+c,w*scale if w>.5 else w,h,d,C,t,solid)
 piece(0,.74,0,1.532,.049,.67,'f4f0e9','trim',True)
 piece(0,.701,0,1.502,.038,.652,'aaa9a1')
 piece(0,.482,0,1.354,.315,.041,'c8c4bc')
 piece(0,.766,0,.221,.008,.078,frame)
 piece(0,.771,0,.184,.006,.045,'44484b')
 for s in [-1,1]:
  a=s*.668
  piece(a,.398,0,.066,.631,.103,frame,'brushed')
  piece(a,.1,0,.091,.054,.592,zinc,'brushed')
  for c in [-.237,.237]:
   if turned:rod((u+c,.046,v-a-.024),(u+c,.046,v-a+.024),.046,K)
   else:rod((u+a*scale-.024,.046,v+c),(u+a*scale+.024,.046,v+c),.046,K)
cushions=[]
def seat5(u,v,s,col='254d92',turned=True):
 walls.append([u-.246,u+.246,v-.223,v+.223])
 def at(dist):return (u+s*dist,v) if turned else (u,v+s*dist)
 cushions.append((u,.434,v,.477,.091,.441,col,s,False,turned))
 b(u,.371,v,.378,.04,.358,K,'trim')
 x,z=at(.213)
 cushions.append((x,.709,z,.466,.402,.079,col,s,True,turned))
 x,z=at(.25)
 b(x,.603,z,.034 if turned else .274,.127,.274 if turned else .034,'222a38','trim')
 rod((u,.072,v),(u,.384,v),.031,K)
 for a in np.arange(5)*1.25664:
  X,Z=u+.259*np.sin(a),v+.259*np.cos(a)
  rod((u,.107,v),(X,.069,Z),.022,K);rod((X-.023,.035,Z),(X+.023,.035,Z),.035,K)
for u in [5.66,9.125,12.59]:
 for v in [5.8,9.76]:
  for s in [-1,1]:
   for t in [-1,1]:
    desk501(u+.341*s,v+.771*t,True)
    for q in [-1,1]:
     seat5(u+s*(.968+random.uniform(-.023,.029)),v+.771*t+.379*q,s)
# Teacher desk and laptop dock
# The teacher desk physically shares the entire near edge of the centre island.
joinV=5.80-.771-1.532/2
deskV=joinV-.67/2
islandWidth=2*.341+.67
desk501(9.125,deskV,scale=islandWidth/1.532)
seat5(9.125,deskV-.636,-1,'234a88',False)
b(8.801,.791,deskV-.045,.423,.05,.281,'393d43','trim')
b(8.8,.82,deskV-.045,.41,.016,.264,'7e878d','brushed')
b(8.8,.832,deskV-.028,.338,.009,.168,K,'keys')
b(8.8,.949,deskV-.175,.409,.244,.022,K,'trim')
b(8.8,.949,deskV-.189,.385,.22,.008,'30353b','glassdark')
for i in range(3):b(9.548,.769+i*.009,deskV+.035,.24,.009,.299,A,'paper')
assert abs(deskV+.335-joinV)<1e-8
# Rear wall, left to right: printer, cabinet, printer, free desk
def printer(u):
 v=12.563
 b(u,.437,v,.706,.857,.617,'edeae1','trim',True)
 b(u,.079,v,.653,.143,.592,char,'rubber')
 for i in range(3):
  y=.212+i*.174
  b(u,y,v-.311,.666,.163,.027,'d9d9d6','trim')
  b(u,y+.049,v-.33,.241,.036,.028,'5d6364','trim')
 b(u,.818,v-.145,.632,.165,.35,'22292b','trim')
 b(u-.028,.749,v-.221,.397,.014,.242,A)
 b(u,.942,v,.739,.098,.655,'ebeae5','trim')
 b(u,1.016,v,.7,.052,.588,'b9bdb7','trim')
 b(u-.058,1.077,v+.029,.533,.095,.464,A,'trim')
 b(u-.175,1.148,v,.293,.05,.387,'47494d','trim')
 b(u+.206,.947,v-.367,.251,.085,.093,'333937','trim')
 b(u+.206,.96,v-.419,.143,.053,.014,'317484','glassdark')
 for i in range(3):b(u+.287+i*.013,.956,v-.421,.009,.013,.01,'88b6a9')
printer(6.045);printer(11.207)
b(8.335,.395,12.62,1.324,.79,.544,'b4b2a6','trim',True)
for s in [-1,1]:
 b(8.335+s*.325,.409,12.338,.64,.696,.039,'dfdccf','trim')
 b(8.335+s*.06,.551,12.303,.021,.151,.042,frame,'brushed')
b(8.335,.803,12.616,1.369,.04,.566,'e5dfd6','trim')
desk501(12.998,12.574)
# Raise furniture as a group, retaining 2D collision coordinates.
for i in range(startB,len(B)):
 x,y,z,*args=B[i];B[i]=(x,y+.10,z,*args)
for i in range(startR,len(beams)):
 p,q,*args=beams[i];beams[i]=(np.add(p,[0,.1,0]),np.add(q,[0,.1,0]),*args)
cushions=[(x,y+.1,z,*args) for x,y,z,*args in cushions]
