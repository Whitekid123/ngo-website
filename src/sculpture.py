import bpy
import math
import os

bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
scene = bpy.context.scene

def linear(value):
    return value / 12.92 if value < .04045 else ((value + .055) / 1.055) ** 2.4

def color(hexadecimal):
    return tuple(linear(int(hexadecimal[i:i+2], 16) / 255) for i in (0, 2, 4))

def material(name, hexadecimal, roughness=.42, metallic=0, variation=None):
    mat = bpy.data.materials.new(name)
    rgb = color(hexadecimal)
    mat.diffuse_color = (*rgb, 1)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    links = mat.node_tree.links
    bsdf = nodes.get('Principled BSDF')
    bsdf.inputs['Base Color'].default_value = (*rgb, 1)
    bsdf.inputs['Roughness'].default_value = roughness
    bsdf.inputs['Metallic'].default_value = metallic
    return mat

deep = material('Bottle green mineral glaze', '184d36', .31, .12, '0d3325')
leaf = material('Fern green mineral glaze', '50804b', .34, .08, '386844')
acid = material('Yellow green enamel', 'c9e86c', .28, .08, 'b2d45a')
ivory = material('Warm limestone', 'e6e4ca', .54, 0, 'cac8a9')
ground = material('Celadon studio ground', 'd8dbc9', .82, 0, 'cfd3bd')
tread = material('Dark green inlay', '2b5140', .38, .06)
plinth_mat = material('Warm cast stone', 'b9bea6', .51, 0, 'aab49b')

def bevel(obj, amount, segments=3):
    mod = obj.modifiers.new('Soft machine edges', 'BEVEL')
    mod.width = amount
    mod.segments = segments
    normal = obj.modifiers.new('Area weighted normals', 'WEIGHTED_NORMAL')
    normal.keep_sharp = True

def cube(name, dimensions, position, mat, radius=.025):
    bpy.ops.mesh.primitive_cube_add(size=1, location=position)
    obj = bpy.context.object
    obj.name = name
    obj.dimensions = dimensions
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    obj.data.materials.append(mat)
    if radius:
        bevel(obj, radius)
    return obj

def arch(name, y, bottom, x, radius, gap, rise, depth, mat):
    center = bottom + rise
    inner_radius = radius - gap
    outer = [(-radius, bottom)]
    inner = [(-inner_radius, bottom)]
    for i in range(65):
        theta = math.pi * (1 - i / 64)
        outer.append((radius * math.cos(theta), center + radius * math.sin(theta)))
        inner.append((inner_radius * math.cos(theta), center + inner_radius * math.sin(theta)))
    outer.append((radius, bottom))
    inner.append((inner_radius, bottom))
    n = len(outer)
    vertices = []
    for cord in (y-depth/2, y+depth/2):
        vertices.extend((u+x, cord, v) for u,v in outer)
        vertices.extend((u+x, cord, v) for u,v in inner)
    faces = []
    for i in range(n-1):
        j = i + 1
        faces.extend([(i,j,j+n,i+n), (i+2*n,i+3*n,j+3*n,j+2*n),
                      (i,i+2*n,j+2*n,j), (i+n,j+n,j+3*n,i+3*n)])
    faces.extend([(0,n,3*n,2*n), (n-1,3*n-1,4*n-1,2*n-1)])
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(vertices, [], faces)
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    scene.collection.objects.link(obj)
    obj.data.materials.append(mat)
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.mesh.normals_make_consistent(inside=False)
    bpy.ops.object.mode_set(mode='OBJECT')
    obj.select_set(False)
    bevel(obj, .037, 4)
    return obj

cube('Stone plinth', (5.38,5.04,.32), (0,.02,.10), plinth_mat, .09)
cube('Lower green course', (5.24,4.91,.13), (0,.02,.305), deep, .027)
cube('Limestone deck', (5.10,4.78,.14), (0,.02,.414), ivory, .028)
for i in range(10):
    height = .13 + .139 * i
    cube(f'Continuous stair / tread {i+1}', (2.15,.438,height), (-.06,-2.075+.448*i,.48+height/2), ivory, .012)
    for line in range(2):
        cube(f'Tread inlay {i+1}-{line+1}', (1.87,.012,.005), (-.06,-2.235+.448*i+.036*line,.482+height), tread, 0)

for name,y,x,rad,rise,mat in [
    ('First opening', -1.37, -.06, 1.39, 1.77, deep),
    ('Second opening', -.54, -.06, 1.52, 2.03, leaf),
    ('Third opening', .29, -.06, 1.67, 2.29, acid),
    ('Fourth opening', 1.12, -.06, 1.80, 2.55, leaf),
    ('Fifth opening', 1.95, -.06, 1.94, 2.80, deep),
]:
    arch(name,y,.49,x,rad,.285,rise,.245,mat)

out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'threshold.glb')
bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', export_apply=True)
