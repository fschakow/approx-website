# Orthographic projection, units internal to the artwork.
from math import sin,cos,pi
out=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="-8 -170 660 570"><g stroke="#193e66" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.25">']
white='#fcfeff';side='#dceaf5';mid='#eef6fc';dark='#587896'
def pt(x,y,z):return '%.2f,%.2f'%(18+x+.65*y,335-.34*x+.42*y-z)
def face(points,c=white,w=1.2):
 out.append('<polygon points="'+ ' '.join(pt(*p) for p in points)+'" fill="'+c+'" stroke-width="'+str(w)+'"/>')
def line(a,b,w=.85):
 out.append(f'<path d="M{pt(*a)} L{pt(*b)}" stroke-width="{w}"/>')
def box(x,y,z,a,b,h,c=white,s=side):
 X,Y,Z=x+a,y+b,z+h
 face([(x,y,z),(x,Y,z),(x,Y,Z),(x,y,Z)],s)
 face([(x,Y,z),(X,Y,z),(X,Y,Z),(x,Y,Z)],c)
 face([(x,y,Z),(X,y,Z),(X,Y,Z),(x,Y,Z)])
def roll(x,y,z,r,d,axis=1,c=mid):
 def ring(t):
  return [(x+r*cos(a),y+t,z+r*sin(a)) if axis else (x+r*cos(a),y+r*sin(a),z+t) for a in [i*pi/24 for i in range(48)]]
 a,b=ring(0),ring(d)
 face(a,c,.95)
 for i in ([0,24] if axis else [16,40]):line(a[i],b[i])
 if d>0:
  idx=range(22,48) if axis else range(5,31)
  face([a[i] for i in idx]+[b[i] for i in reversed(idx)],c,.55)
 face(b,white,1)
def bolt(x,y,z):roll(x,y,z,2,1)
def foot(x,y):
 roll(x+6,y+6,0,10,4,0)
 roll(x+6,y+6,4,3,13,0)
 box(x,y,15,12,12,106)
 box(x-1,y-1,15,14,14,5)
 line((x+3,y+12,21),(x+3,y+12,108))
for y in [13,108]:
 for x in [46,212,470]:
  foot(x,y)
  if y==13:box(x,25,32,12,83,9)
 box(49,y,46,177,9,8)
 box(207,y,51,272,9,7)
box(263,2,20,181,137,104)
for x in [267,355]:
 box(x,139,25,85,3,88)
 box(x+8,142,85,3,4,18,dark)
 for j in range(5):line((x+44,142,34+4*j),(x+76,142,34+4*j),1.6)
 for z in [33,95]:box(x+80,142,z,4,3,10)
box(0,12,106,515,110,23)
for i in range(13):roll(8+15*i,12,130,7.3,110)
box(197,12,124,318,110,14,mid)
for x in range(205,516,8):line((x,13,138),(x,121,138),.5)
for y in [6,121]:
 box(0,y,102,521,8,27)
 box(1,y,125,518,9,4)
 for x in range(8,520,15):bolt(x,y+8,116)
 for x in [34,148,239,487]:
  box(x,y+6,105,10,6,56)
  bolt(x+5,y+12,111)
  box(x-2,y+5,151,14,8,6)
 box(13,y+4,147,494,4,6)
for x in range(25,246,52):
 box(x,40,138,39,50,17)
 box(x-1,39,154,41,52,4)
for x in [253,419]:
 for y in [0,135]:box(x,y,125,13,10,137)
 box(x,0,248,13,145,16)
for x in [275,389]:
 box(x,22,148,12,94,12)
 box(x,34,160,12,10,80)
 roll(x+6,47,190,10,74)
box(307,55,184,55,38,64)
box(299,18,170,72,108,18)
for x in [304,320,350,366]:roll(x,111,189,3,57,0)
out.append('<g fill-opacity=".72">')
for x in [267,343]:
 box(x,136,135,75,8,109,'#e3f2fd')
 box(x+6,144,141,63,1,96,'#f4faff')
 for i in range(3):line((x+12+i*7,145,177),(x+39+i*7,145,220),.65)
 box(x+55 if x==267 else x+15,145,177,5,7,28,dark)
out.append('</g>')
box(245,-5,244,197,156,22)
box(242,-7,266,203,160,6)
for x in range(257,440,29):bolt(x,151,255)
box(306,15,272,22,114,52)
for r,d in [(34,109),(28,110),(13,111),(6,123)]:roll(316,19,321,r,d)
box(398,123,238,8,49,9)
box(367,166,200,76,15,62)
box(372,181,214,65,2,43,dark)
for x in [379,390,401,433]:roll(x,182,207,3,3)
for z in [272,295,308,321]:roll(428,16,z,4 if z==272 else 7,23 if z==272 else 13,0,mid)
box(51,131,92,42,18,34)
for r,d in [(15,8),(10,12),(5,16)]:roll(72,149,109,r,d)
for x in [55,88]:
 for z in [96,122]:bolt(x,149,z)
out.append('</g></svg>')
open('assets/packing.svg','w').write(''.join(out))
