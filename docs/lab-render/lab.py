import bpy, math, random, sys, os
from mathutils import Vector, Matrix, Euler
R=math.radians
random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene; C=bpy.context.collection
# ---------- materials
def mat(name,col,metal=0,rough=.5,bump=0,bscale=400,aniso=0,coat=0,emit=0,trans=0,ior=1.5,alpha=1,noise=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; n=m.node_tree; b=n.nodes['Principled BSDF']; I=b.inputs
    I['Base Color'].default_value=(*col,1); I['Metallic'].default_value=metal; I['Roughness'].default_value=rough
    I['Anisotropic'].default_value=aniso; I['Coat Weight'].default_value=coat; I['Coat Roughness'].default_value=.15
    I['Transmission Weight'].default_value=trans; I['IOR'].default_value=ior
    if emit: I['Emission Color'].default_value=(*col,1); I['Emission Strength'].default_value=emit
    if bump or noise:
        tc=n.nodes.new('ShaderNodeTexCoord'); t=n.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=bscale; t.inputs['Detail'].default_value=3
        n.links.new(tc.outputs['Object'],t.inputs['Vector'])
        if bump:
            u=n.nodes.new('ShaderNodeBump'); u.inputs['Strength'].default_value=bump; u.inputs['Distance'].default_value=.001
            n.links.new(t.outputs['Fac'] if 'Fac' in t.outputs else t.outputs[0],u.inputs['Height']); n.links.new(u.outputs['Normal'],I['Normal'])
        if noise:
            t2=n.nodes.new('ShaderNodeTexNoise'); t2.inputs['Scale'].default_value=2.2; t2.inputs['Detail'].default_value=8; n.links.new(tc.outputs['Object'],t2.inputs['Vector'])
            mr=n.nodes.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value=.3; mr.inputs['From Max'].default_value=.7; mr.inputs['To Min'].default_value=rough-noise; mr.inputs['To Max'].default_value=rough+noise
            n.links.new(t2.outputs[0],mr.inputs['Value']); n.links.new(mr.outputs[0],I['Roughness'])
    return m
WHITE=mat('powder white',(.72,.74,.76),0,.42,.12,900,coat=.15)
GRAPH=mat('graphite',(.028,.032,.038),.1,.48,.15,900)
DARK=mat('black plastic',(.012,.013,.016),0,.38)
ALU=mat('brushed alu',(.62,.64,.67),1,.3,.05,300,aniso=.6)
ALUD=mat('dark anodised',(.09,.1,.115),1,.36)
STEEL=mat('steel',(.5,.52,.55),1,.22)
RUB=mat('rubber',(.012,.012,.013),0,.7)
BLUE=mat('blue paint',(.0,.095,.62),0,.35,coat=.3)
GLOW=mat('blue light',(.05,.25,1),emit=3.2)
GLOWS=mat('status',(.05,.35,1),emit=20)
WLED=mat('white led',(.8,.9,1),emit=7)
GLASS=mat('glass',(.93,.97,1),0,.015,trans=1,ior=1.12)
FLOOR=mat('floor',(.055,.062,.072),0,.27,.05,60,noise=.12)
WALL=mat('wall',(.03,.042,.06),0,.6,.1,500)
PANEL=mat('panel',(.045,.06,.082),.2,.45)
TOP=mat('worktop',(.05,.056,.064),0,.4,.1,700)
PCBG=mat('pcb',(.004,.05,.032),0,.35,coat=.6)
PCBB=mat('pcb blue',(.003,.03,.13),0,.35,coat=.6)
GOLD=mat('gold',(.85,.55,.18),1,.28)
CHIP=mat('chip',(.014,.014,.016),0,.42)
PRINT=mat('printed part',(.0,.13,.7),0,.45,.25,1500)
ORNG=mat('cable orange',(.7,.18,.02),0,.5)
def img(path,strength):
    m=bpy.data.materials.new('screen'); m.use_nodes=True; n=m.node_tree; b=n.nodes['Principled BSDF']; t=n.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(path)
    b.inputs['Base Color'].default_value=(0,0,0,1); b.inputs['Roughness'].default_value=.18
    n.links.new(t.outputs['Color'],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=strength; return m
# ---------- helpers
def add(name,me,m,parent=None,loc=(0,0,0),rot=(0,0,0),bevel=0,seg=3,smooth=True):
    o=bpy.data.objects.new(name,me); C.objects.link(o); o.location=loc; o.rotation_euler=rot
    if m: me.materials.append(m)
    if parent: o.parent=parent
    if bevel:
        b=o.modifiers.new('b','BEVEL'); b.width=bevel; b.segments=seg; b.limit_method='ANGLE'; b.angle_limit=R(35)
    if smooth:
        for p in me.polygons: p.use_smooth=True
        me.set_sharp_from_angle(angle=R(38)) if hasattr(me,'set_sharp_from_angle') else None
    return o
import bmesh
def box(sx,sy,sz,m,loc=(0,0,0),rot=(0,0,0),bevel=.006,parent=None,name='box'):
    bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); bmesh.ops.scale(bm,vec=(sx,sy,sz),verts=bm.verts); me=bpy.data.meshes.new(name); bm.to_mesh(me); return add(name,me,m,parent,loc,rot,min(bevel,min(sx,sy,sz)*.45))
AX={'z':(0,0,0),'x':(0,R(90),0),'y':(R(90),0,0)}
def cyl(r,h,m,loc=(0,0,0),axis='z',r2=None,bevel=.004,parent=None,seg=64,name='cyl',rot=None):
    bm=bmesh.new(); bmesh.ops.create_cone(bm,cap_ends=True,segments=seg,radius1=r,radius2=r if r2 is None else r2,depth=h); me=bpy.data.meshes.new(name); bm.to_mesh(me); return add(name,me,m,parent,loc,rot or AX[axis],min(bevel,h*.45,r*.4))
def tube(pts,r,m,parent=None,res=12):
    cu=bpy.data.curves.new('tube','CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=5; cu.resolution_u=res; s=cu.splines.new('BEZIER'); s.bezier_points.add(len(pts)-1)
    for p,c in zip(s.bezier_points,pts): p.co=c; p.handle_left_type=p.handle_right_type='AUTO'
    o=bpy.data.objects.new('tube',cu); C.objects.link(o); cu.materials.append(m)
    if parent: o.parent=parent
    return o
def bolts(n,rad,m,center,axis='z',r=.008,h=.008,parent=None,ph=0):
    for i in range(n):
        a=ph+2*math.pi*i/n; u,v=math.cos(a)*rad,math.sin(a)*rad
        p={'z':(u,v,0),'x':(0,u,v),'y':(u,0,v)}[axis]; cyl(r,h,m,tuple(c+q for c,q in zip(center,p)),axis,parent=parent,seg=6,bevel=.001)
def cast(parts,m,parent=None,voxel=.007,smooth=14,name='cast'):
    """Hulls of primitives, fused and smoothed so joints get casting-like fillets."""
    bm=bmesh.new()
    for part in parts:
        t=bmesh.new()
        for (kind,a) in part:
            if kind=='c':
                r,h,loc,ax=a; mtx=Matrix.Translation(loc)@Euler(AX[ax]).to_matrix().to_4x4(); bmesh.ops.create_cone(t,cap_ends=True,segments=48,radius1=r,radius2=r,depth=h,matrix=mtx)
            else:
                sz,loc=a; bmesh.ops.create_cube(t,size=1,matrix=Matrix.Translation(loc)@Matrix.Diagonal((*sz,1)))
        g=bmesh.ops.convex_hull(t,input=t.verts); 
        me=bpy.data.meshes.new('t'); h=bmesh.new(); vs={}
        for f in t.faces: pass
        t.to_mesh(me); bm.from_mesh(me); t.free(); h.free()
    me=bpy.data.meshes.new(name); bm.to_mesh(me); o=add(name,me,m,parent)
    r=o.modifiers.new('r','REMESH'); r.mode='VOXEL'; r.voxel_size=voxel; r.use_smooth_shade=True
    s=o.modifiers.new('s','SMOOTH'); s.factor=.5; s.iterations=smooth
    return o
def empty(loc,parent=None,rot=(0,0,0)):
    o=bpy.data.objects.new('e',None); C.objects.link(o); o.location=loc; o.rotation_euler=rot; o.parent=parent; return o
def extr(length,loc,axis,size=.04,parent=None):
    """T-slot aluminium extrusion profile."""
    s=size/2; g=size*.1; d=size*.16; bm=bmesh.new(); pts=[]
    side=[(-s,-s),(-g,-s),(-g,-s+d),(g,-s+d),(g,-s),]
    for k in range(4):
        c,q=math.cos(k*math.pi/2),math.sin(k*math.pi/2); pts+=[(x*c-y*q,x*q+y*c) for x,y in side]
    f=bm.faces.new([bm.verts.new((x,y,-length/2)) for x,y in pts]); e=bmesh.ops.extrude_face_region(bm,geom=[f]); bmesh.ops.translate(bm,vec=(0,0,length),verts=[v for v in e['geom'] if isinstance(v,bmesh.types.BMVert)]); bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    me=bpy.data.meshes.new('extr'); bm.to_mesh(me); return add('extr',me,ALU,parent,loc,AX[axis],.0008,1,False)
# ---------- robot (local +x is forward)
def robot(loc,yaw,j1=0,j2=8,j3=0,j5=0,grip=.03):
    root=empty(loc,rot=(0,0,yaw))
    box(.62,.62,.03,GRAPH,(0,0,.015),bevel=.004,parent=root); bolts(4,.38,STEEL,(0,0,.036),r=.016,h=.014,parent=root,ph=R(45))
    box(.46,.46,.36,GRAPH,(0,0,.21),bevel=.02,parent=root); box(.5,.5,.03,GRAPH,(0,0,.405),bevel=.006,parent=root)
    box(.004,.3,.2,ALUD,(.232,0,.22),bevel=.002,parent=root); 
    b=empty((0,0,.42),root)
    cast([[('c',(.205,.05,(0,0,.025),'z'))],[('c',(.175,.2,(0,0,.12),'z')),('b',((.16,.24,.15),(-.2,0,.1)))]],WHITE,b)
    bolts(8,.188,STEEL,(0,0,.054),r=.009,h=.012,parent=b,ph=R(22)); box(.02,.16,.09,DARK,(-.285,0,.1),bevel=.006,parent=b)
    for y in(-.045,.045): cyl(.02,.05,STEEL,(-.31,y,.1),'x',parent=b); tube([(-.33,y,.1),(-.42,y,.08),(-.43,y,-.1),(-.36,y*1.1,-.2),(-.225,y*1.1,-.22)],.013,RUB,b)
    cyl(.17,.022,GRAPH,(0,0,.233),parent=b); cyl(.174,.006,BLUE,(0,0,.248),parent=b,bevel=.001)
    t=empty((0,0,.25),b,(0,0,R(j1)))
    # turret with shoulder yoke
    cast([[('c',(.172,.06,(0,0,.03),'z')),('c',(.1,.2,(.13,.0,.24),'y'))],[('c',(.135,.075,(.13,.115,.25),'y')),('b',((.2,.075,.05),(.02,.1,.03)))],[('c',(.095,.24,(-.09,-.02,.2),'z')),('b',((.16,.2,.04),(-.03,0,.03)))]],WHITE,t)
    cyl(.082,.12,DARK,(-.09,-.02,.38),parent=t,bevel=.012); cyl(.06,.02,ALUD,(-.09,-.02,.445),parent=t)
    for i in range(6): cyl(.0835,.005,GRAPH,(-.09,-.02,.342+i*.014),parent=t,bevel=.001)
    cyl(.118,.03,GRAPH,(.13,.167,.25),'y',parent=t,bevel=.008); bolts(8,.09,STEEL,(.13,.184,.25),'y',.007,.008,t)
    a=empty((.13,-.02,.25),t,(0,R(j2),0))
    L=.68
    cast([[('c',(.128,.12,(0,0,0),'y')),('c',(.07,.1,(0,0,L*.42),'y'))],[('c',(.07,.1,(0,0,L*.42),'y')),('c',(.1,.115,(0,0,L),'y'))]],WHITE,a,.006,18)
    box(.05,.004,.3,GRAPH,(0,-.062,L*.47),bevel=.0018,parent=a)
    for z,r in((0,.1),(L,.078)): cyl(r,.045,GRAPH,(0,-.078,z),'y',parent=a,bevel=.009); cyl(r*.55,.012,ALUD,(0,-.104,z),'y',parent=a); bolts(8,r*.78,STEEL,(0,-.102,z),'y',.0062,.007,a)
    tube([(-.13,.09,.02),(-.16,.09,L*.3),(-.13,.09,L*.7),(-.15,.11,L+.02)],.019,RUB,a)
    for z in(.18,.5): box(.07,.05,.03,ALUD,(-.115,.075,z),bevel=.005,parent=a)
    f=empty((0,.02,L),a,(0,R(j3-j2),0))
    # elbow housing + forearm
    cast([[('c',(.105,.14,(0,0,0),'y')),('b',((.18,.17,.15),(-.07,.0,.09)))],[('b',((.12,.15,.13),(.0,0,.1))),('c',(.07,.05,(.2,0,.1),'x'))],[('c',(.07,.05,(.2,0,.1),'x')),('c',(.052,.05,(.62,0,.1),'x'))]],WHITE,f,.006,14)
    cyl(.05,.1,DARK,(-.2,.04,.1),'x',parent=f,bevel=.01); cyl(.05,.1,DARK,(-.2,-.045,.1),'x',parent=f,bevel=.01); cyl(.0715,.014,GRAPH,(.235,0,.1),'x',parent=f); cyl(.0725,.005,BLUE,(.248,0,.1),'x',parent=f,bevel=.001)
    box(.13,.003,.026,GRAPH,(.4,-.0615,.112),bevel=.001,parent=f)
    w=empty((.655,0,.1),f)
    cyl(.05,.03,GRAPH,(.005,0,0),'x',parent=w)
    cast([[('c',(.045,.03,(.02,0,0),'x')),('c',(.047,.032,(.1,.042,0),'y'))],[('c',(.045,.03,(.02,0,0),'x')),('c',(.047,.032,(.1,-.042,0),'y'))]],WHITE,w,.004,8)
    for y in(-.064,.064): cyl(.034,.012,GRAPH,(.1,y,0),'y',parent=w)
    k=empty((.1,0,0),w,(0,R(90-j3+j5),0))
    cast([[('c',(.04,.05,(0,0,0),'y')),('c',(.036,.03,(.06,0,0),'x'))]],WHITE,k,.0035,8)
    cyl(.036,.018,ALU,(.085,0,0),'x',parent=k,bevel=.002); cyl(.0375,.005,GLOWS,(.0975,0,0),'x',parent=k,bevel=.001)
    # force sensor and parallel gripper
    cyl(.034,.024,ALUD,(.112,0,0),'x',parent=k,bevel=.002); box(.06,.13,.062,ALUD,(.155,0,0),bevel=.006,parent=k); box(.012,.136,.04,ALU,(.188,0,0),bevel=.002,parent=k)
    box(.004,.05,.03,BLUE,(.155,0,-.0325),(0,R(90),0),bevel=.001,parent=k)
    for s in(-1,1):
        box(.03,.03,.034,ALU,(.205,s*(grip+.018),0),bevel=.003,parent=k); box(.085,.012,.026,ALUD,(.255,s*(grip+.01),0),bevel=.003,parent=k); box(.04,.005,.024,RUB,(.278,s*(grip+.0025),0),bevel=.001,parent=k)
    # dress pack
    tube([(-.15,.11,.12),(-.02,.12,.21),(.2,.03,.215),(.45,.0,.185),(.64,.055,.175),(.73,.09,.09)],.0125,RUB,f)
    for x in(.05,.36): box(.02,.05,.05,ALUD,(x,.03 if x<.1 else 0,.19),bevel=.004,parent=f)
    return dict(root=root,t=t,a=a,f=f,w=w,k=k)
def pose(rb,j1,j2,j3,j5=0):
    rb['t'].rotation_euler=(0,0,R(j1)); rb['a'].rotation_euler=(0,R(j2),0); rb['f'].rotation_euler=(0,R(j3-j2),0); rb['k'].rotation_euler=(0,R(90-j3+j5),0)
# ---------- machined parts
def gear(r,h,teeth,m,loc,parent=None,rot=(0,0,0),hole=.3):
    bm=bmesh.new(); n=teeth*8; o=[];
    for i in range(n):
        a=2*math.pi*i/n; p=(i%8)/8; k=1 if p<.36 else (.93 if p<.5 else .86 if p<.86 else .93); o.append((r*k*math.cos(a),r*k*math.sin(a)))
    q=[(r*hole*math.cos(2*math.pi*i/n),r*hole*math.sin(2*math.pi*i/n)) for i in range(n)]
    V=[[bm.verts.new((x,y,z)) for x,y in ring] for ring,z in((o,h/2),(q,h/2),(q,-h/2),(o,-h/2))]
    for j in range(4):
        A,B=V[j],V[(j+1)%4]
        for i in range(n): bm.faces.new((A[i],A[(i+1)%n],B[(i+1)%n],B[i]))
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); me=bpy.data.meshes.new('gear'); bm.to_mesh(me); return add('gear',me,m,parent,loc,rot,.0015,2)
def impeller(loc,m,parent=None,r=.075):
    e=empty(loc,parent); cyl(r,.01,m,(0,0,.005),parent=e,bevel=.002); cyl(r*.42,.06,m,(0,0,.035),r2=r*.16,parent=e,bevel=.002); cyl(r*.1,.075,STEEL,(0,0,.04),parent=e)
    for i in range(9):
        a0=2*math.pi*i/9; bm=bmesh.new(); L=[];K=12
        for s in range(K+1):
            t=s/K; rr=r*(.2+.78*t); a=a0+t*1.0; h=.062*(1-t)**1.2+.018; L.append([bm.verts.new((rr*math.cos(a),rr*math.sin(a),z)) for z in(.008,h)])
        for s in range(K): bm.faces.new((L[s][0],L[s+1][0],L[s+1][1],L[s][1]))
        me=bpy.data.meshes.new('blade'); bm.to_mesh(me); o=add('blade',me,m,e); so=o.modifiers.new('s','SOLIDIFY'); so.thickness=.0025
    return e
def pcb(w,d,m,loc,rot=0,parent=None,seed=1,leds=True):
    rnd=random.Random(seed); e=empty(loc,parent,(0,0,rot)); box(w,d,.0016,m,bevel=.0004,parent=e)
    for sx in(-1,1):
        for sy in(-1,1): cyl(.0028,.0022,GOLD,(sx*(w/2-.006),sy*(d/2-.006),0),parent=e,seg=20,bevel=.0003); cyl(.0018,.01,ALU,(sx*(w/2-.006),sy*(d/2-.006),-.005),parent=e,seg=12)
    box(.021,.021,.0022,CHIP,(rnd.uniform(-.1,.1)*w,rnd.uniform(-.1,.1)*d,.002),bevel=.0003,parent=e)
    for sy in(-1,1):
        n=int(w*.62/.00508); box(n*.00508,.0052,.0085,DARK,(0,sy*(d/2-.0045),.005),bevel=.0004,parent=e)
        for i in range(n): box(.0024,.0024,.0004,GOLD,((i-n/2+.5)*.00508,sy*(d/2-.0045),.0094),bevel=0,parent=e)
    for _ in range(26):
        x,y=rnd.uniform(-.42,.42)*w,rnd.uniform(-.3,.3)*d; s=rnd.choice([(.004,.002,.0012),(.003,.0016,.001),(.007,.005,.0018),(.009,.006,.002)]); box(*s,rnd.choice([CHIP,CHIP,ALU,GOLD]),(x,y,.0008+s[2]/2),(0,0,rnd.choice([0,R(90)])),bevel=.0002,parent=e)
    box(.012,.015,.0065,ALU,(-w/2+.004,-d*.18,.004),bevel=.0006,parent=e); box(.0085,.011,.0045,ALU,(-w/2+.003,d*.12,.003),bevel=.0006,parent=e)
    for i in range(2): cyl(.0035,.009,ALU,(w*.3,d*(-.12+.2*i),.0053),parent=e,seg=24,bevel=.0006)
    if leds: box(.002,.0012,.0008,GLOWS,(w*.36,d*.26,.0013),bevel=0,parent=e)
    return e
# ---------- furniture
def bench(x0,x1,y,d=.75,h=.9):
    w=x1-x0; cx=(x0+x1)/2; box(w,d,.04,TOP,(cx,y,h-.02),bevel=.004); box(w,.012,.03,ALU,(cx,y-d/2-.004,h-.02),bevel=.002)
    xs=[x0+.05+i*(w-.1)/max(1,round(w/1.2)) for i in range(round(w/1.2)+1)]
    for x in xs:
        for yy in(-d/2+.06,d/2-.06): extr(h-.06,(x,y+yy,(h-.06)/2+.02),'z',.045); cyl(.025,.02,RUB,(x,y+yy,.01))
        extr(d-.16,(x,y,.16),'y',.04)
    extr(w-.1,(cx,y+d/2-.06,.16),'x',.04); box(w-.1,d-.2,.018,GRAPH,(cx,y,.19),bevel=.002)
def drawers(x,y,w=.45,h=.62,d=.55):
    box(w,d,h,GRAPH,(x,y,.21+h/2),bevel=.006)
    for i in range(3): z=.21+h*(i+.5)/3; box(w-.03,.014,h/3-.014,PANEL,(x,y-d/2-.006,z),bevel=.003); box(w*.5,.014,.012,ALU,(x,y-d/2-.024,z+h/6-.045),bevel=.004)
def printer(x,y,z):
    e=empty((x,y,z)); W,D,H=.52,.5,.62
    box(W,D,.1,GRAPH,(0,0,.06),bevel=.01,parent=e); box(W,D,.07,GRAPH,(0,0,H-.01),bevel=.01,parent=e)
    for sx in(-1,1):
        for sy in(-1,1): box(.035,.035,H-.1,GRAPH,(sx*(W/2-.0175),sy*(D/2-.0175),H/2+.02),bevel=.004,parent=e); 
        for sy in(-1,1): cyl(.02,.02,RUB,(sx*(W/2-.05),sy*(D/2-.05),.005),parent=e)
        box(.004,D-.07,H-.17,GLASS,(sx*(W/2-.012),0,H/2+.02),bevel=0,parent=e)
    box(W-.06,.008,H-.16,PANEL,(0,D/2-.02,H/2+.02),bevel=0,parent=e)
    box(W-.066,.005,H-.17,GLASS,(0,-D/2+.01,H/2+.02),bevel=0,parent=e); box(.012,.022,.14,ALU,(W/2-.055,-D/2-.008,H/2+.02),bevel=.004,parent=e)
    box(W-.1,.012,.008,WLED,(0,-D/2+.05,H-.052),bevel=.001,parent=e); box(W-.1,.012,.008,WLED,(0,D/2-.05,H-.052),bevel=.001,parent=e)
    box(.34,.34,.012,ALUD,(0,0,.2),bevel=.002,parent=e); box(.33,.33,.003,DARK,(0,0,.208),bevel=.0008,parent=e); box(.26,.05,.02,ALU,(0,.0,.185),bevel=.002,parent=e)
    for sx in(-1,1): cyl(.006,.42,STEEL,(sx*.2,.16,.34),parent=e,seg=24); box(.03,.36,.02,ALU,(sx*.2,0,.455),bevel=.002,parent=e)
    for dz in(0,.03): cyl(.005,.4,STEEL,(0,-.02,.452+dz),'x',parent=e,seg=24)
    box(.06,.055,.075,DARK,(.02,-.03,.46),bevel=.006,parent=e); cyl(.02,.008,ALU,(.02,-.062,.465),'y',parent=e); cyl(.012,.018,ALU,(.02,-.03,.415),parent=e); cyl(.006,.012,GOLD,(.02,-.03,.4),r2=.0025,parent=e,rot=(R(180),0,0))
    tube([(.02,-.02,.5),(.06,.05,.56),(.12,.12,.55),(.16,.2,.5)],.006,DARK,e)
    im=impeller((0,-.01,.21),PRINT,e,.11); im.scale=(1,1,1.9)
    box(.17,.006,.06,DARK,(-.13,-D/2-.002,.06),bevel=.002,parent=e); scr=box(.09,.002,.045,SCR2,(-.13,-D/2-.006,.06),bevel=0,parent=e)
    cyl(.09,.012,GRAPH,(W/2+.022,.06,.36),'x',parent=e); cyl(.075,.05,PRINT,(W/2+.05,.06,.36),'x',parent=e,bevel=.012); cyl(.09,.006,GRAPH,(W/2+.08,.06,.36),'x',parent=e)
    return e
def plane_uv(w,h,m,loc,rot,parent=None):
    me=bpy.data.meshes.new('p'); me.from_pydata([(-w/2,0,-h/2),(w/2,0,-h/2),(w/2,0,h/2),(-w/2,0,h/2)],[],[(0,1,2,3)]); uv=me.uv_layers.new(); 
    for i,c in enumerate([(0,0),(1,0),(1,1),(0,1)]): uv.data[i].uv=c
    return add('screen',me,m,parent,loc,rot,smooth=False)
def monitor(x,y,z,w=.72,h=.41,rot=0,m=None):
    e=empty((x,y,z),rot=(0,0,rot)); box(w+.016,.022,h+.016,DARK,(0,0,.14+h/2),bevel=.004,parent=e); plane_uv(w,h,m,(0,-.0125,.14+h/2),(0,0,0),e)
    box(.05,.03,.2,ALUD,(0,.03,.14),bevel=.006,parent=e); box(.26,.19,.012,ALUD,(0,.03,.006),bevel=.005,parent=e)
def keyboard(x,y,z):
    e=empty((x,y,z)); box(.42,.13,.014,DARK,(0,0,.007),(R(3),0,0),bevel=.004,parent=e)
    for r in range(5):
        for c in range(15): box(.0225,.0195,.006,GRAPH,((c-7)*.0268,(2-r)*.0236,.0165+(2-r)*.0012),(R(3),0,0),bevel=.0018,parent=e)
    box(.058,.1,.028,DARK,(.33,-.01,.014),bevel=.012,parent=e)
def scope(x,y,z,rot=0):
    e=empty((x,y,z),rot=(0,0,rot)); box(.36,.15,.2,GRAPH,(0,0,.115),bevel=.012,parent=e); box(.345,.01,.185,PANEL,(0,-.074,.115),bevel=.004,parent=e); plane_uv(.2,.13,SCR3,(-.058,-.0805,.125),(0,0,0),e)
    for r in range(3):
        for c in range(2): cyl(.0105,.016,ALUD,(.082+c*.045,-.086,.17-r*.036),'y',parent=e,seg=32)
        box(.02,.004,.008,GLOW if r==1 else ALU,(.15,-.08,.17-r*.036),bevel=.001,parent=e)
    for c in range(4): cyl(.0075,.022,GOLD if c%2 else STEEL,(-.12+c*.05,-.09,.042),'y',parent=e,seg=24)
    for c,k in((0,ORNG),(2,RUB)): tube([(-.12+c*.05,-.1,.042),(-.12+c*.05,-.16,.015),(-.08+c*.05,-.25,.006),(.0 if c==0 else .15,-.31,.022)],.0028,k,e)
P=os.path.dirname(os.path.abspath(__file__))
SCR1=img(P+'/s1.png',1.6); SCR2=img(P+'/s2.png',1.8); SCR3=img(P+'/s3.png',1.8)
# ---------- room
box(26,26,.1,FLOOR,(0,0,-.05),bevel=0); 
YW=2.75
for i in range(-9,10): box(1.17,.05,2.5,PANEL,(i*1.2,YW,1.55),bevel=.008); box(1.17,.05,1.2,WALL,(i*1.2,YW+.02,3.45),bevel=.008)
box(24,.06,.28,GRAPH,(0,YW-.01,.14),bevel=.006); box(24,.1,5,WALL,(0,YW+.12,2.4),bevel=0)
box(5.4,.018,.01,GLOW,(1.9,YW-.05,.3),bevel=0)
# benches along the wall
bench(-.35,3.75,2.25,.78,.9)
drawers(.75,2.25); drawers(2.55,2.25)
printer(2.62,2.25,.9); monitor(1.35,2.38,.9,m=SCR1); monitor(.56,2.42,.9,.5,.3,R(14),SCR3) if False else None
keyboard(1.3,2.02,.9); scope(.32,2.36,.9,R(8))
pcb(.12,.08,PCBG,(.5,2.03,.913),R(12),seed=3); pcb(.075,.055,PCBB,(.33,2.0,.913),R(-9),seed=5); pcb(.09,.06,PCBG,(.12,2.06,.913),R(20),seed=8)
for i,(w,c) in enumerate([(.13,GRAPH),(.13,BLUE),(.13,GRAPH),(.13,GRAPH),(.13,BLUE)]): box(w,.2,.11,c,(-.2+i*.145,2.5,1.52),bevel=.01)
for x in(-.3,.55): box(.02,.24,.2,ALU,(x,2.55,1.37),bevel=.003)
box(1.0,.27,.02,ALUD,(.1,2.52,1.455),bevel=.003)
# fixture table in front of robot
def table():
    X,Y=-.13,.02; H=.78; e=empty((X,Y,0)); W,D=.78,.62
    for sx in(-1,1):
        for sy in(-1,1): extr(H-.06,(sx*(W/2-.04),sy*(D/2-.04),(H-.06)/2+.03),'z',.05,e); cyl(.03,.03,RUB,(sx*(W/2-.04),sy*(D/2-.04),.015),parent=e)
        extr(D-.13,(sx*(W/2-.04),0,.14),'y',.04,e); extr(D-.13,(sx*(W/2-.04),0,H-.07),'y',.04,e)
    for sy in(-1,1): extr(W-.13,(0,sy*(D/2-.04),.14),'x',.04,e); extr(W-.13,(0,sy*(D/2-.04),H-.07),'x',.04,e)
    box(W+.02,D+.02,.028,ALU,(0,0,H-.014),bevel=.003,parent=e)
    for i in range(9):
        for j in range(7): cyl(.006,.002,DARK,((i-4)*.08,(j-3)*.08,H+.0004),parent=e,seg=20,bevel=0)
    box(.3,.2,.022,ALUD,(-.02,-.02,H+.011),bevel=.003,parent=e); 
    for i in(-1,1): box(.03,.06,.04,STEEL,(-.02+i*.12,-.02,H+.042),bevel=.004,parent=e); cyl(.008,.03,DARK,(-.02+i*.12,-.02,H+.075),parent=e)
    gear(.062,.02,24,STEEL,(-.02,-.02,H+.033),e); 
    gear(.045,.016,18,ALU,(.27,-.2,H+.008),e); gear(.032,.02,14,GOLD,(.2,-.24,H+.01),e); impeller((-.3,-.2,H),ALU,e,.06); cyl(.022,.07,STEEL,(-.3,.05,H+.035),parent=e); cyl(.015,.05,ALUD,(-.24,.09,H+.025),parent=e)
    # sensor camera on a post
    extr(.5,(-.33,.25,H+.25),'z',.03,e); box(.05,.075,.05,ALUD,(-.28,.22,H+.47),(0,R(25),R(-30)),bevel=.006,parent=e); cyl(.018,.03,DARK,(-.25,.2,H+.455),'x',parent=e,rot=(0,R(115),R(-30))); 
    cyl(.008,.004,GLOWS,(-.3,.18,H+.49),'y',parent=e)
    return e
table()
RB=robot((.9,.1,0),R(180)); gear(.04,.018,16,STEEL,(.283,0,0),RB['k'],(0,R(90),0))
# control cabinet
box(.55,.5,1.05,GRAPH,(4.15,2.3,.56),bevel=.012); box(.47,.01,.9,PANEL,(4.15,2.047,.56),bevel=.004); box(.14,.006,.09,DARK,(4.15,2.04,.86),bevel=.002); box(.012,.008,.2,ALU,(4.33,2.04,.55),bevel=.003)
for i,m in enumerate((GLOWS,WLED,ALU)): cyl(.012,.012,m,(4.05+i*.05,2.04,.74),'y')
# ---------- lights
def area(loc,target,sx,sy,power,col=(1,1,1),name='a'):
    l=bpy.data.lights.new(name,'AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.energy=power; l.color=col; o=bpy.data.objects.new(name,l); C.objects.link(o); o.location=loc; o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
area((-1.6,-2.2,3.4),(.6,.3,.9),2.2,1.2,120,(1,.97,.93))
area((3.4,-.6,2.9),(.8,.2,1.1),.5,2.4,110,(.72,.84,1))
area((.6,2.2,3.5),(.7,.3,.9),3.6,.35,85,(.8,.9,1))
area((1.6,1.2,2.9),(1.6,2.3,.9),3.6,.3,42,(1,.97,.94))
area((-4.5,.5,1.8),(0,.3,1),.4,2.4,26,(.25,.5,1))
S.world=bpy.data.worlds.new('w'); S.world.use_nodes=True; S.world.node_tree.nodes['Background'].inputs[0].default_value=(.02,.035,.06,1); S.world.node_tree.nodes['Background'].inputs[1].default_value=.5
# ---------- camera + render
cam=bpy.data.objects.new('cam',bpy.data.cameras.new('cam')); C.objects.link(cam); S.camera=cam
def view(loc,target,lens,focus=None,f=2.8):
    cam.location=loc; cam.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); cam.data.lens=lens
    cam.data.dof.use_dof=focus is not None
    if focus: cam.data.dof.focus_distance=(Vector(focus)-Vector(loc)).length; cam.data.dof.aperture_fstop=f
S.render.engine='CYCLES'; cy=S.cycles; cy.use_denoising=True
try: cy.denoiser='OPENIMAGEDENOISE'
except Exception as e: print('denoiser',e)
cy.max_bounces=8; cy.transmission_bounces=8; cy.caustics_reflective=cy.caustics_refractive=False; cy.use_adaptive_sampling=True; cy.adaptive_threshold=.02; cy.sample_clamp_indirect=4; S.render.use_persistent_data=True
S.view_settings.view_transform='AgX'
try: S.view_settings.look='AgX - Medium High Contrast'
except Exception as e: print(e)
S.render.image_settings.file_format='PNG'
def render(path,w,h,spp):
    S.render.resolution_x=w; S.render.resolution_y=h; S.render.resolution_percentage=100; cy.samples=spp; S.render.filepath=path; bpy.ops.render.render(write_still=True)
POSE=(0,12,14,0)
pose(RB,*POSE)
# extra light for the benches
area((1.4,1.5,2.5),(1.4,2.2,.9),3.4,.25,26,(1,.98,.95))
_l=area((2.62,2.2,1.42),(2.62,2.2,1.0),.34,.2,2.2,(.9,.95,1))
VIEWS={
 'mobile':dict(v=((-.75,-3.35,1.4),(.42,.35,.98),44,(.35,0,1.2),2.8)),
 'hero':dict(v=((-1.0,-3.75,1.42),(-.3,.4,1.08),32,(.35,0,1.2),2.8)),
 'wide':dict(v=((1.35,-3.9,1.6),(1.35,1.2,1.05),30,(1.0,.8,1.1),5.6)),
 'arm':dict(v=((-.75,-1.35,1.5),(.18,.05,1.14),42,(.05,0,1.1),2.8)),
 'printer':dict(v=((2.2,.75,1.42),(2.62,2.2,1.2),40,(2.6,2.1,1.2),2.8)),
 'electronics':dict(v=((.02,1.45,1.25),(.36,2.13,.98),44,(.4,2.05,.94),4)),
 'workstation':dict(v=((.85,.85,1.45),(1.4,2.35,1.12),40,(1.35,2.2,1.1),2.8)),
}

def hero_frame(t):
    # t 0..1: camera eases across while the arm brings the part to the fixture
    e=t*t*(3-2*t); j2=2+12*e; j3=2+15*e
    pose(RB,(-16+17*e),j2,j3); x=-1.24+.42*t
    view((x-.08,-3.8+.1*t,1.5-.1*t),(-.43,.4,1.06),32,(.35,0,1.2),2.8)
