import bpy, re, math, sys, os
from mathutils import Vector
argv = sys.argv[sys.argv.index('--')+1:]
svg, font, outdir, frames, res_x, res_y = argv[0], argv[1], argv[2], int(argv[3]), int(argv[4]), int(argv[5])
preview = len(argv) > 6 and argv[6] == 'preview'
mode = argv[7] if len(argv) > 7 else 'full'

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

# ---------- Kleeblatt aus dem SVG-Pfad (nur M, C, Z absolut) ----------
d = re.search(r'd="([^"]+)"', open(svg).read()).group(1)
nums = [float(x) for x in re.findall(r'-?\d+\.?\d*', d)]
# erster Punkt M x y, dann C-Segmente zu je 6 Zahlen
start = (nums[0], nums[1]); segs = [nums[i:i+6] for i in range(2, len(nums), 6) if len(nums[i:i+6]) == 6]
S_ = 0.5/54.0   # Blattlänge ~54 -> 0.5 (Kleeblatt-Durchmesser ~1)
def P(x, y): return Vector((x*S_, -y*S_, 0))
cu = bpy.data.curves.new('clover', 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'
for k in range(5):
    a = math.radians(k*72)
    def R(v): return Vector((v.x*math.cos(-a) - v.y*math.sin(-a), v.x*math.sin(-a) + v.y*math.cos(-a), 0))
    sp = cu.splines.new('BEZIER'); n = len(segs); sp.bezier_points.add(n-1)
    pts = [P(*start)] + [P(s[4], s[5]) for s in segs]
    # Punkt i: Anker pts[i], Handle rechts = c1 von Segment i, Handle links = c2 von Segment i-1
    for i in range(n):
        bp = sp.bezier_points[i]
        bp.co = R(pts[i])
        bp.handle_right = R(P(segs[i][0], segs[i][1]))
        prev = segs[i-1]
        bp.handle_left = R(P(prev[2], prev[3]))
        bp.handle_left_type = bp.handle_right_type = 'FREE'
    sp.use_cyclic_u = True
cu.extrude = 0.06; cu.bevel_depth = 0.012; cu.bevel_resolution = 4; cu.resolution_u = 24
clover = bpy.data.objects.new('Clover', cu); sc.collection.objects.link(clover)

# ---------- Schriftzug FIVR. ----------
fnt = bpy.data.fonts.load(font)
td = bpy.data.curves.new('word', 'FONT'); td.body = 'FIVR.'; td.font = fnt
td.size = 1.0; td.space_character = 1.06; td.extrude = 0.06; td.bevel_depth = 0.012; td.bevel_resolution = 4; td.resolution_u = 24
td.align_y = 'CENTER'
word = bpy.data.objects.new('Word', td); sc.collection.objects.link(word)
bpy.context.view_layer.update()
wy = [ (word.matrix_world @ Vector(c)).y for c in word.bound_box ]
sc_ = 0.86 / (max(wy)-min(wy)); word.scale = (sc_, sc_, 1)
bpy.context.view_layer.update()
wx = [ (word.matrix_world @ Vector(c)).x for c in word.bound_box ]; wy = [ (word.matrix_world @ Vector(c)).y for c in word.bound_box ]
word.location = (0.5 + 0.42 - min(wx), -(max(wy)+min(wy))/2, 0)

# ---------- Material: warmes Off-White, seidig ----------
mat = bpy.data.materials.new('FIVR'); mat.use_nodes = True
bs = mat.node_tree.nodes['Principled BSDF']
bs.inputs['Base Color'].default_value = (0.42, 0.415, 0.40, 1)
bs.inputs['Roughness'].default_value = 0.5
bs.inputs['Metallic'].default_value = 0.35
for o in (clover, word): o.data.materials.append(mat)

# ---------- Gruppe zentrieren, Drehachse = Mitte ----------
bpy.context.view_layer.update()
xs = []; ys = []
for o in (clover, word):
    for c in o.bound_box:
        w = o.matrix_world @ Vector(c); xs.append(w.x); ys.append(w.y)
cx, cy = (min(xs)+max(xs))/2, (min(ys)+max(ys))/2
width, height = max(xs)-min(xs), max(ys)-min(ys)
piv = bpy.data.objects.new('Pivot', None); sc.collection.objects.link(piv)
for o in (clover, word):
    o.parent = piv; o.location.x -= cx; o.location.y -= cy
print('size', width, height)
if mode == 'coin':
    # Rückseite: dieselbe Logo-Kopie, um 180° gedreht und direkt dahinter -> von beiden Seiten lesbar
    for o in (clover, word):
        o.location.z += 0.072
        cp = o.copy(); cp.data = o.data; sc.collection.objects.link(cp); cp.parent = None
        cp.location = (-o.location.x, o.location.y, -o.location.z); cp.rotation_euler = (0, math.pi, 0); cp.parent = piv

# Drehung von -90° bis +90° um die senkrechte Achse (immer lesbar, nahtlose Schleife)
sc.frame_start = 1; sc.frame_end = frames
for f in range(1, frames+1):
    t = (f-1)/frames
    tgt = clover if mode == 'clover' else piv
    tgt.rotation_euler = (0, math.radians(360*t), 0)
    tgt.keyframe_insert('rotation_euler', frame=f)
for fc in []:
    for kp in fc.keyframe_points: kp.interpolation = 'LINEAR'

# ---------- Kamera (orthografisch, frontal) ----------
camd = bpy.data.cameras.new('cam'); camd.type = 'PERSP'; camd.lens = 85
ortho_w = width*1.12
res_y = int(round(res_x * (height*1.3) / (width*1.12)))
cam = bpy.data.objects.new('Cam', camd); sc.collection.objects.link(cam); sc.camera = cam
cam.location = (0, 0, ortho_w*85/36); cam.rotation_euler = (0, 0, 0)

# ---------- Licht ----------
def light(name, typ, loc, rot, energy, size=1.0):
    ld = bpy.data.lights.new(name, typ); ld.energy = energy
    if typ == 'AREA': ld.size = size
    lo = bpy.data.objects.new(name, ld); lo.location = loc; lo.rotation_euler = rot; sc.collection.objects.link(lo)
light('Key', 'AREA', (-4, 4, 5), (math.radians(-38), math.radians(-35), 0), 520, 3)
light('Fill', 'AREA', (4, -2, 6), (math.radians(18), math.radians(30), 0), 90, 6)
light('Rim', 'AREA', (3, 5, -2), (math.radians(-120), math.radians(25), 0), 900, 3)
world = bpy.data.worlds.new('w'); sc.world = world; world.use_nodes = True
world.node_tree.nodes['Background'].inputs['Color'].default_value = (0.02, 0.02, 0.022, 1)
world.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.6

# ---------- Render ----------
eng = [e for e in ('BLENDER_EEVEE_NEXT', 'BLENDER_EEVEE') if e in bpy.types.RenderSettings.bl_rna.properties['engine'].enum_items.keys()]
sc.render.engine = eng[0]
try: sc.eevee.taa_render_samples = 32 if preview else 64
except Exception: pass
sc.render.film_transparent = True
sc.view_settings.view_transform = 'Standard'
sc.render.resolution_x = res_x; sc.render.resolution_y = res_y; sc.render.resolution_percentage = 100
camd.sensor_fit = 'HORIZONTAL'
sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'
sc.render.filepath = os.path.join(outdir, 'f_')
if preview:
    for f in (1, frames//4, frames//2):
        sc.frame_set(f); sc.render.filepath = os.path.join(outdir, f'prev_{f:03d}.png'); bpy.ops.render.render(write_still=True)
else:
    bpy.ops.render.render(animation=True)
