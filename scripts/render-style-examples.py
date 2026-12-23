# Renders the 3D example artwork for Icon types and Illustration styles. All models are original.
# Needs Blender as a Python module (pip install bpy) and Pillow. Run: python scripts/render-style-examples.py
# With no arguments it renders all four pictures into assets/ as WebP.
import math,os,subprocess,sys
if len(sys.argv)==1:
    from PIL import Image
    here=os.path.dirname(os.path.abspath(__file__));assets=os.path.join(here,'..','assets')
    for job,target,w,h in (('icon-clay','icon-types/clay-3d',576,576),('icon-gloss','icon-types/glossy-3d',576,576),('lh-clay','illustration-styles/clay-3d',960,720),('lh-low','illustration-styles/low-poly',960,720)):
        png=os.path.join(assets,target+'.png');subprocess.run([sys.executable,__file__,job,png,str(w),str(h),'64'],check=True)
        Image.open(png).save(png[:-3]+'webp',quality=88,method=6);os.remove(png)
    sys.exit()
import bpy
from mathutils import Vector
job,out,W,H,S=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5])
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
def srgb(h):
    h=h.lstrip('#');c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple((x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in c)+(1,)
def mat(h,rough=.55,metal=0,coat=0,emit=0,trans=0):
    m=bpy.data.materials.new('m');m.use_nodes=True;b=next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value=srgb(h);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal
    b.inputs['Coat Weight'].default_value=coat;b.inputs['Coat Roughness'].default_value=.05
    if emit:b.inputs['Emission Color'].default_value=srgb(h);b.inputs['Emission Strength'].default_value=emit
    return m
def fin(o,m,bevel=0,smooth=True,seg=6):
    o.data.materials.append(m)
    if bevel:
        b=o.modifiers.new('b','BEVEL');b.width=bevel;b.segments=seg;b.limit_method='ANGLE'
    if smooth:
        for p in o.data.polygons:p.use_smooth=True
    return o
def box(loc,dim,m,bevel=0,smooth=True,rot=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc,rotation=rot);o=bpy.context.object;o.scale=dim;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);return fin(o,m,bevel,smooth)
def cyl(loc,r,d,m,bevel=0,rot=(0,0,0),v=96,smooth=True):
    bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=d,location=loc,rotation=rot,vertices=v);return fin(bpy.context.object,m,bevel,smooth)
def cone(loc,r1,r2,d,m,bevel=0,v=96,smooth=True):
    bpy.ops.mesh.primitive_cone_add(radius1=r1,radius2=r2,depth=d,location=loc,vertices=v);return fin(bpy.context.object,m,bevel,smooth)
def ball(loc,r,m,scale=(1,1,1),sub=None):
    if sub is None:
        bpy.ops.mesh.primitive_uv_sphere_add(radius=r,location=loc,segments=64,ring_count=32)
    else: bpy.ops.mesh.primitive_ico_sphere_add(radius=r,location=loc,subdivisions=sub)
    o=bpy.context.object;o.scale=scale;return fin(o,m,0,sub is None)
def area(loc,size,power,col='#ffffff',target=(0,0,0)):
    l=bpy.data.lights.new('l','AREA');l.size=size;l.energy=power;l.color=srgb(col)[:3];o=bpy.data.objects.new('l',l);sc.collection.objects.link(o);o.location=loc
    o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
def cam(loc,target,lens=70,ortho=0):
    c=bpy.data.cameras.new('c');c.lens=lens;o=bpy.data.objects.new('c',c);sc.collection.objects.link(o);o.location=loc
    if ortho:c.type='ORTHO';c.ortho_scale=ortho
    o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler();sc.camera=o
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;bg=w.node_tree.nodes.get('Background')
def world(h,s):bg.inputs[0].default_value=srgb(h);bg.inputs[1].default_value=s
R=(math.pi/2,0,0)
if job in('icon-clay','icon-gloss'):
    g=job=='icon-gloss';k=dict(rough=.12,coat=1) if g else dict(rough=.75)
    body=mat('#5a5fe0' if not g else '#3b3fd0',**k);trim=mat('#f7f4ff' if not g else '#eef0ff',**k);dark=mat('#262a5c' if not g else '#14173d',**k);org=mat('#ff9d4d' if not g else '#ff8a2a',**k);yel=mat('#ffd98a',**k)
    box((0,0,0),(3.3,1.15,2.15),body,.42)
    box((-.15,0,1.1),(1.35,.9,.62),body,.2);cyl((1.05,0,1.16),.27,.3,org,.09)
    cyl((-.1,-.62,-.05),.86,.42,trim,.14,R);cyl((-.1,-.86,-.05),.65,.3,dark,.1,R)
    lens=mat('#7fd0ff' if g else '#8fb4ff',rough=.08 if g else .4,coat=1 if g else 0);ball((-.1,-.95,-.05),.43,lens,(1,.42,1));ball((-.27,-1.12,.14),.1,mat('#ffffff',emit=1.2))
    box((1.12,-.56,.52),(.5,.2,.32),yel,.09)
    world('#dfe3ff',.55);area((-4,-5,6),4,520,'#fff3e6');area((5,-4,1),4,170,'#b9c0ff');area((0,4,5),3,260)
    cam((-4.6,-10.2,4.0),(-.02,-.1,.16),104);sc.render.film_transparent=True
def lighthouse(lp):
    sm=not lp;v=9 if lp else 96;f=dict(rough=.8)
    wht=mat('#fff6ea',**f);red=mat('#ef6a4c',**f);dk=mat('#2d3270',**f);gl=mat('#ffd27a',emit=2.2);sea=mat('#3f8fc4' if lp else '#6fb4ea',rough=.35 if lp else .5);grass=mat('#6cb27b' if lp else '#8fcf9b',**f);rock=mat('#8b86a8' if lp else '#c9bfe0',**f)
    if lp:
        import random;random.seed(4)
        bpy.ops.mesh.primitive_grid_add(x_subdivisions=46,y_subdivisions=46,size=54);o=bpy.context.object;o.location=(0,3,-.35)
        for p in o.data.vertices:p.co.z+=random.uniform(-.16,.2);p.co.x+=random.uniform(-.25,.25);p.co.y+=random.uniform(-.25,.25)
        fin(o,sea,0,False)
        def rk(loc,r,m,s):
            o=ball(loc,r,m,s,2)
            for p in o.data.vertices:p.co*=random.uniform(.86,1.12)
        rk((.3,.2,-.2),2.2,rock,(1.25,1,.5));rk((.2,.2,.32),1.75,grass,(1.25,1,.42));rk((-2.9,-1.2,-.25),.6,rock,(1,1,.8));rk((3.6,.6,-.2),.7,rock,(1,1,.9))
    else:
        box((0,3,-.6),(40,26,.7),sea,.1)
        ball((.3,.2,-.25),2.3,rock,(1.25,1,.42));ball((.2,.2,.1),1.9,grass,(1.25,1,.4));ball((-2.9,-1.2,-.25),.5,rock,(1.2,1,.8));ball((3.7,.3,-.25),.6,rock,(1.2,1,.8))
    n=5;z=.7;h=.72;r=lambda i:.78-.075*i
    for i in range(n):cone((0,0,z+h*i+h/2),r(i),r(i+1),h,red if i%2 else wht,0 if lp else .035,v,sm)
    t=z+h*n;cyl((0,0,t+.07),.66,.16,dk,0 if lp else .05,(0,0,0),v,sm);cyl((0,0,t+.42),.32,.55,gl,0,(0,0,0),v,sm);cone((0,0,t+.92),.52,.04,.5,red,0 if lp else .06,v,sm);ball((0,0,t+1.22),.09,dk,sub=1 if lp else None)
    box((1.45,-.1,1.02),(1.05,.9,.75),wht,0 if lp else .08,sm)
    bpy.ops.mesh.primitive_cylinder_add(vertices=3,radius=.72,depth=1.2,location=(1.45,-.1,1.62),rotation=(0,math.pi/2,0));o=bpy.context.object;o.location=(1.45,-.1,1.55);o.scale=(.62,.72,1);fin(o,red,0 if lp else .06,sm)
    box((1.3,-.56,.9),(.26,.06,.45),dk,0 if lp else .02,sm);box((0,-.71,1.0),(.3,.12,.55),dk,0 if lp else .05,sm);box((0,-.6,2.45),(.18,.1,.28),dk,0,sm)
    if lp:
        tr=mat('#3f8c66',**f)
        for x,y,s in((-1.35,.3,1),(-1.85,-.25,.75),(2.35,.5,.8)):
            cone((x,y,1.05+.55*s),.42*s,0,1.1*s,tr,0,6,False)
    else:
        tr=mat('#5fb58a',**f)
        for x,y,s in((-1.4,.2,.5),(-1.85,-.35,.36),(2.4,.2,.38)):ball((x,y,.75+s*.8),s,tr)
    cl=mat('#ffffff',rough=.9)
    for x,y,zz,s in((-3.1,3,4.3,.6),(3.4,3,3.5,.5)):
        for dx,k in((-.8,.7),(0,1),(.85,.75)):ball((x+dx*s,y,zz+(k-1)*s*.4),s*k,cl,(1,.7,.8),2 if lp else None)
if job=='lh-clay':
    lighthouse(False);world('#cfd8ff',.75);bg.inputs[0].default_value=srgb('#c9d3ff');area((-6,-6,9),5,1100,'#ffe9d2',(0,0,2));area((7,-3,4),5,250,'#b9c0ff',(0,0,2));cam((-3.2,-16,5.2),(.25,0,2.35),62)
    box((0,16,6),(60,.2,40),mat('#dbe1ff',rough=1))
if job=='lh-low':
    lighthouse(True);world('#ffd9b8',.7);area((-8,-5,7),2,1700,'#ffd0a0',(0,0,2));area((7,-3,4),5,200,'#8fa6ff',(0,0,2));cam((-5,-15.5,6.2),(.25,0,2.2),62)
    box((0,20,6),(90,.2,60),mat('#ffcfae',rough=1,emit=.35))
sc.render.engine='CYCLES';sc.cycles.device='CPU';sc.cycles.samples=S;sc.cycles.use_denoising=True;sc.cycles.denoiser='OPENIMAGEDENOISE'
sc.render.resolution_x=W;sc.render.resolution_y=H;sc.view_settings.view_transform='Standard'
sc.render.image_settings.file_format='PNG';sc.render.image_settings.color_mode='RGBA' if sc.render.film_transparent else 'RGB';sc.render.filepath=out
bpy.ops.render.render(write_still=True)
