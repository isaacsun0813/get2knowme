import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Each flock circles the globe on its own tilted ring.
const FLOCKS = [
  { axis: [0.3, 1, 0.2], start: 0.4, radius: 29.6, speed: 0.045 },
  { axis: [-0.7, 0.6, 0.4], start: 2.3, radius: 30.4, speed: -0.038 },
  { axis: [0.9, 0.35, -0.3], start: 4.4, radius: 29.2, speed: 0.04 },
];
// Places in the flock: behind the leader, and out to the side.
const FORMATION = [
  [0, 0],
  [0.95, 0.8],
  [1.05, -0.85],
  [2, 1.75],
  [2.2, -1.6],
];
const COUNT = FLOCKS.length * FORMATION.length;

function wingShape() {
  const geometry = new THREE.BufferGeometry();
  // Nose along +x, wing out along +z.
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(
      [
        0.2, 0, 0, -0.16, 0, 0, 0.02, 0.06, 0.4, 0.02, 0.06, 0.4, -0.16, 0, 0,
        -0.2, 0, 0.8,
      ],
      3,
    ),
  );
  geometry.computeVertexNormals();
  return geometry;
}

export default function Birds({
  paused,
  reducedMotion,
}: {
  paused: boolean;
  reducedMotion: boolean;
}) {
  const wings = useRef<THREE.InstancedMesh>(null);
  const time = useRef(0);
  const placed = useRef(false);
  const geometry = useMemo(wingShape, []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  const rings = useMemo(
    () =>
      FLOCKS.map((flock) => {
        const axis = new THREE.Vector3(...flock.axis).normalize();
        const from = new THREE.Vector3(1, 0, 0).cross(axis).normalize();
        return { ...flock, from, side: axis.clone().cross(from), axis };
      }),
    [],
  );
  const scratch = useMemo(
    () => ({
      up: new THREE.Vector3(),
      size: new THREE.Vector3(),
      forward: new THREE.Vector3(),
      right: new THREE.Vector3(),
      bird: new THREE.Matrix4(),
      wing: new THREE.Matrix4(),
      mirror: new THREE.Matrix4().makeScale(1, 1, -1),
    }),
    [],
  );
  useFrame(({ camera }, delta) => {
    if (!wings.current || paused || (reducedMotion && placed.current)) return;
    placed.current = true;
    if (!reducedMotion) time.current += Math.min(delta, 0.1);
    const { up, size, forward, right, bird, wing, mirror } = scratch;
    let index = 0;
    rings.forEach((ring, flock) => {
      const heading = Math.sign(ring.speed);
      FORMATION.forEach(([behind, aside], place) => {
        const at =
          ring.start +
          ring.speed * time.current -
          (heading * behind) / ring.radius;
        up.copy(ring.from)
          .multiplyScalar(Math.cos(at))
          .addScaledVector(ring.side, Math.sin(at));
        forward
          .copy(ring.from)
          .multiplyScalar(-Math.sin(at) * heading)
          .addScaledVector(ring.side, Math.cos(at) * heading);
        right.crossVectors(forward, up);
        bird.makeBasis(forward, up, right);
        const beat = time.current * 5 + place * 1.7 + flock;
        // Flap for a while, then glide.
        const effort = THREE.MathUtils.smoothstep(
          Math.sin(time.current * 0.5 + place * 0.4 + flock * 2),
          -0.3,
          0.4,
        );
        const lift = 0.2 + Math.sin(beat) * 0.5 * effort;
        up.multiplyScalar(ring.radius + Math.sin(beat * 0.3) * 0.08);
        up.addScaledVector(right, aside);
        bird.setPosition(up);
        // Keep birds small when they pass right under the camera.
        size.setScalar(
          THREE.MathUtils.clamp(camera.position.distanceTo(up) / 45, 0.4, 1),
        );
        bird.scale(size);
        wing.makeRotationX(-lift).premultiply(bird);
        wings.current!.setMatrixAt(index++, wing);
        wing.makeRotationX(-lift).premultiply(mirror).premultiply(bird);
        wings.current!.setMatrixAt(index++, wing);
      });
    });
    wings.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh
      ref={wings}
      args={[geometry, undefined, COUNT * 2]}
      frustumCulled={false}
    >
      <meshBasicMaterial color="#2e4053" side={THREE.DoubleSide} />
    </instancedMesh>
  );
}
