"""3D logo. Usage: python render.py <word|icon> <light|dark> <output.png> <width> <height> <samples>. Needs: pip install bpy"""
import bpy,json,math,sys
from mathutils import Vector
J=json.load(open(__file__.replace('render.py','outlines.json')))['polys']
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene; C=bpy.context.collection
def mat(n,col,rough,metal=0,coat=0):
    m=bpy.data.materials.new(n); m.use_nodes=True; I=m.node_tree.nodes['Principled BSDF'].inputs; I['Base Color'].default_value=(*col,1); I['Roughness'].default_value=rough; I['Metallic'].default_value=metal; I['Coat Weight'].default_value=coat; I['Coat Roughness'].default_value=.06; return m
lin=lambda h:tuple(((int(h[i:i+2],16)/255+.055)/1.055)**2.4 if int(h[i:i+2],16)>10 else int(h[i:i+2],16)/255/12.92 for i in(0,2,4))
RED=mat('red',lin('d5151b'),.42,0,.25); NAVY=mat('navy',lin('0b2850'),.42,0,.25); WHITE=mat('white',lin('e9edf2'),.42,0,.25)
def shape(polys,m,depth,bev,name):
    cu=bpy.data.curves.new(name,'CURVE'); cu.dimensions='2D'; cu.fill_mode='BOTH'; cu.extrude=depth/2-bev; cu.bevel_depth=bev; cu.bevel_resolution=4; cu.offset=-bev
    for p in polys:
        q=[p[0]]
        for a in p[1:]:
            if math.dist(a,q[-1])>.05: q.append(a)
        if math.dist(q[0],q[-1])<.05: q.pop()
        s=cu.splines.new('POLY'); s.points.add(len(q)-1); s.use_cyclic_u=True
        for pt,(x,y) in zip(s.points,q): pt.co=(x/100,-y/100,0,1)
    cu.materials.append(m); o=bpy.data.objects.new(name,cu); C.objects.link(o); return o
def area(loc,tgt,sx,sy,e,col=(1,1,1)):
    l=bpy.data.lights.new('a','AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.energy=e; l.color=col; o=bpy.data.objects.new('a',l); C.objects.link(o); o.location=loc; o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
kind,tone,out,W,H,spp=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4]),int(sys.argv[5]),int(sys.argv[6])
if kind=='word':
    for q in (RED,NAVY,WHITE): q.node_tree.nodes['Principled BSDF'].inputs['Coat Weight'].default_value=0; q.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=.3
M=NAVY if tone=='light' else WHITE
if kind=='icon': objs=[shape(J['ired'],RED,.3,.014,'r'),shape(J['irest'],M,.3,.014,'s')]; w,h=1.0,1.0; rot=(math.radians(15),math.radians(-27),0)
else: objs=[shape(J['red'],RED,.24,.008,'r'),shape(J['rest'],M,.24,.008,'s')]; w,h=max(x for p in J['rest'] for x,y in p)/100,1.2; rot=(math.radians(20),math.radians(-6),0)
root=bpy.data.objects.new('root',None); C.objects.link(root)
for o in objs: o.parent=root; o.location=(-w/2,h/2,0)
root.rotation_euler=rot
R=max(w,h); 
def sun(d,e,ang,col=(1,1,1)):
    l=bpy.data.lights.new('s','SUN'); l.energy=e; l.angle=math.radians(ang); l.color=col; o=bpy.data.objects.new('s',l); C.objects.link(o); o.rotation_euler=(-Vector(d)).to_track_quat('-Z','Y').to_euler()
T=1.0 if tone=='dark' else 1.0
sun((-.75,1.25,.95),(3.0 if tone=='dark' else 3.6),18)
sun((1.2,.25,.55),(.8 if tone=='dark' else 1.5),30,(.86,.92,1))
sun((-.2,-.5,1),(.9 if tone=='dark' else .9),40)
area((-R*.2,4.2,.6),(0,0,0),R*1.6+1,1.2,(30 if kind=='icon' else 70))
S.world=bpy.data.worlds.new('w'); S.world.use_nodes=True; b=S.world.node_tree.nodes['Background']; b.inputs[0].default_value=(.8,.86,.95,1); b.inputs[1].default_value=.3
cam=bpy.data.objects.new('c',bpy.data.cameras.new('c')); C.objects.link(cam); S.camera=cam; cam.data.lens=130; cam.data.sensor_width=36
asp=W/H; need=max(w*1.12,h*1.3*asp); d=need/2/(36/2/130); cam.location=(0,0,d)
S.render.engine='CYCLES'; c=S.cycles; c.samples=spp; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; S.render.film_transparent=True; S.view_settings.view_transform='Standard'
S.render.resolution_x=W; S.render.resolution_y=H; S.render.image_settings.file_format='PNG'; S.render.image_settings.color_mode='RGBA'; S.render.filepath=out; bpy.ops.render.render(write_still=True)
