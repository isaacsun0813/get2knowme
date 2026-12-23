import * as THREE from "three";
import { EARTH_RADIUS } from "./data";
import type { FlightState } from "./flight";

const FLAKES = 44;
const FLAKE_LIFE = 2.1;
// Angle from the glider to the summit, measured at the centre of the globe.
const SNOW_RANGE = 0.08;

type Flake = {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  size: number;
  spin: number;
};

// Passing over the Alps knocks snow off the summit. It re-arms once the glider
// has left.
export function createSummitSnow(scene: THREE.Group) {
  const peak = new THREE.Vector3();
  const vertex = new THREE.Vector3();
  scene.updateWorldMatrix(true, true);
  const toScene = scene.matrixWorld.clone().invert();
  scene.getObjectByName("Zurich_Pin")!.traverse((object) => {
    if (
      !(object instanceof THREE.Mesh) ||
      Array.isArray(object.material) ||
      object.material.name !== "LM_snow"
    )
      return;
    const positions = object.geometry.attributes.position;
    for (let i = 0; i < positions.count; i++) {
      vertex
        .fromBufferAttribute(positions, i)
        .applyMatrix4(object.matrixWorld)
        .applyMatrix4(toScene);
      if (vertex.lengthSq() > peak.lengthSq()) peak.copy(vertex);
    }
  });
  peak.multiplyScalar(EARTH_RADIUS);
  const peakUp = peak.clone().normalize();

  const geometry = new THREE.IcosahedronGeometry(1, 0);
  const material = new THREE.MeshStandardMaterial({
    color: "#ffffff",
    emissive: "#cfe3f2",
    emissiveIntensity: 0.35,
    flatShading: true,
  });
  const snow = new THREE.InstancedMesh(geometry, material, FLAKES);
  snow.name = "Summit_snow";
  snow.frustumCulled = false;
  snow.visible = false;
  const flakes: Flake[] = Array.from({ length: FLAKES }, () => ({
    position: new THREE.Vector3(),
    velocity: new THREE.Vector3(),
    size: 0,
    spin: 0,
  }));
  const pose = new THREE.Object3D();
  const spread = () => (Math.random() - 0.5) * 2;
  let age = FLAKE_LIFE;
  let overPeak = false;
  let bursts = 0;

  function burst(flight: FlightState) {
    age = 0;
    bursts++;
    snow.visible = true;
    for (const flake of flakes) {
      flake.position
        .set(spread(), spread(), spread())
        .multiplyScalar(0.45)
        .add(peak)
        .addScaledVector(peakUp, -0.5);
      flake.velocity
        .set(spread(), spread(), spread())
        .multiplyScalar(3.2)
        .addScaledVector(flight.forward, 1.2 + flight.speed * 0.4)
        .addScaledVector(peakUp, 1.4 + Math.random() * 2.4);
      flake.size = 0.08 + Math.random() ** 2 * 0.3;
      flake.spin = spread() * 4;
    }
  }

  return {
    snow,
    update(flight: FlightState, flying: boolean, delta: number) {
      const over =
        flying &&
        flight.speed > 0.5 &&
        peakUp.angleTo(flight.normal) < SNOW_RANGE;
      if (over && !overPeak) burst(flight);
      overPeak = over;
      if (age < FLAKE_LIFE) {
        age += delta;
        const left = Math.max(0, 1 - age / FLAKE_LIFE);
        flakes.forEach((flake, index) => {
          flake.velocity.multiplyScalar(Math.exp(-0.7 * delta));
          flake.velocity.addScaledVector(peakUp, -3.2 * delta);
          flake.position.addScaledVector(flake.velocity, delta);
          pose.position.copy(flake.position);
          pose.rotation.set(flake.spin * age, flake.spin * age * 0.7, 0);
          pose.scale.setScalar(flake.size * Math.min(1, left * 2.5));
          pose.updateMatrix();
          snow.setMatrixAt(index, pose.matrix);
        });
        snow.instanceMatrix.needsUpdate = true;
        if (age >= FLAKE_LIFE) snow.visible = false;
      }
      return bursts;
    },
    dispose() {
      geometry.dispose();
      material.dispose();
      snow.dispose();
    },
  };
}
