// Writes the globe the site downloads. The Blender export also holds two old
// textured globes and a sky dome that are never shown and are most of its size.
import { readFile, writeFile } from "node:fs/promises";

const HIDDEN = [
  "world",
  "world.001",
  "geometry_0",
  "geometry_0.001",
  "SkyDome",
];
const root = new URL("../", import.meta.url);
const source = await readFile(
  new URL("models-source/sickEarthFile3.glb", root),
);
const jsonLength = source.readUInt32LE(12);
const gltf = JSON.parse(source.subarray(20, 20 + jsonLength).toString());
const binary = source.subarray(28 + jsonLength);

// Keeps the listed entries of one array and returns old index -> new index.
function keep(key, used) {
  const moved = new Map();
  gltf[key] = (gltf[key] || []).filter((_, index) => {
    if (!used.has(index)) return false;
    moved.set(index, moved.size);
    return true;
  });
  if (!gltf[key].length) delete gltf[key];
  return moved;
}

const nodes = keep(
  "nodes",
  new Set(
    gltf.nodes.flatMap((node, index) =>
      HIDDEN.includes(node.name) ? [] : [index],
    ),
  ),
);
const remap = (list) =>
  list.filter((index) => nodes.has(index)).map((index) => nodes.get(index));
for (const node of gltf.nodes)
  if (node.children) node.children = remap(node.children);
for (const scene of gltf.scenes) scene.nodes = remap(scene.nodes);
for (const { channels } of gltf.animations)
  for (const { target } of channels) target.node = nodes.get(target.node);

const meshes = keep("meshes", new Set(gltf.nodes.map((node) => node.mesh)));
for (const node of gltf.nodes)
  if (node.mesh !== undefined) node.mesh = meshes.get(node.mesh);

const primitives = gltf.meshes.flatMap((mesh) => mesh.primitives);
const samplers = gltf.animations.flatMap((animation) => animation.samplers);
const materials = keep(
  "materials",
  new Set(primitives.map((primitive) => primitive.material)),
);
const accessors = keep(
  "accessors",
  new Set([
    ...primitives.flatMap((primitive) => [
      ...Object.values(primitive.attributes),
      primitive.indices,
    ]),
    ...samplers.flatMap(({ input, output }) => [input, output]),
  ]),
);
for (const primitive of primitives) {
  primitive.material = materials.get(primitive.material);
  if (primitive.indices !== undefined)
    primitive.indices = accessors.get(primitive.indices);
  for (const name of Object.keys(primitive.attributes))
    primitive.attributes[name] = accessors.get(primitive.attributes[name]);
}
for (const sampler of samplers) {
  sampler.input = accessors.get(sampler.input);
  sampler.output = accessors.get(sampler.output);
}
for (const key of ["images", "textures", "samplers"]) delete gltf[key];

const views = keep(
  "bufferViews",
  new Set(gltf.accessors.map((accessor) => accessor.bufferView)),
);
for (const accessor of gltf.accessors)
  if (accessor.bufferView !== undefined)
    accessor.bufferView = views.get(accessor.bufferView);
const chunks = [];
let length = 0;
for (const view of gltf.bufferViews) {
  const start = view.byteOffset || 0;
  const bytes = binary.subarray(start, start + view.byteLength);
  const padding = Buffer.alloc((4 - (bytes.length % 4)) % 4);
  view.byteOffset = length;
  chunks.push(bytes, padding);
  length += bytes.length + padding.length;
}
gltf.buffers = [{ byteLength: length }];

let json = Buffer.from(JSON.stringify(gltf));
json = Buffer.concat([json, Buffer.alloc((4 - (json.length % 4)) % 4, " ")]);
const header = Buffer.alloc(20);
header.writeUInt32LE(0x46546c67, 0);
header.writeUInt32LE(2, 4);
header.writeUInt32LE(28 + json.length + length, 8);
header.writeUInt32LE(json.length, 12);
header.writeUInt32LE(0x4e4f534a, 16);
const binaryHeader = Buffer.alloc(8);
binaryHeader.writeUInt32LE(length, 0);
binaryHeader.writeUInt32LE(0x004e4942, 4);
await writeFile(
  new URL("public/models/earth.glb", root),
  Buffer.concat([header, json, binaryHeader, ...chunks]),
);
