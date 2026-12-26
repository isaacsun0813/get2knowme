import * as THREE from "three";

const ICE = new THREE.Color("#f1f8fb");
// Between the tips of South America and the Antarctic Peninsula.
const ICE_LATITUDE = Math.sin(THREE.MathUtils.degToRad(-60));

// The model has one green material for all land, so Antarctica gets its ice as
// vertex colors on a copy of the ground.
export function freezeAntarctica(ground: THREE.Mesh) {
  const material = ground.material as THREE.MeshStandardMaterial;
  const geometry = ground.geometry.clone();
  const positions = geometry.attributes.position;
  const colors = new Float32Array(positions.count * 3);
  const point = new THREE.Vector3();
  for (let i = 0; i < positions.count; i++) {
    point.fromBufferAttribute(positions, i).normalize();
    (point.y < ICE_LATITUDE ? ICE : material.color).toArray(colors, i * 3);
  }
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  material.color.set("#ffffff");
  material.vertexColors = true;
  ground.geometry = geometry;
}
