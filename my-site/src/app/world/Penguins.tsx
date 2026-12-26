import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { EARTH_RADIUS, type PageId } from "./data";
import type { FlightState } from "./flight";

// Height of the ice floe's top. It covers a gap in the model's land at the pole.
const FLOE_TOP = EARTH_RADIUS * 1.036;
const POND = 1.15;
const PATH = 2.2;
const WALK_SPEED = 0.16;
// Angle from the glider to the pole at which the penguins start flapping.
const GREETING_RANGE = 0.45;
const south = new THREE.Vector3(0, -1, 0);

// Five walk around the pond in a loose line. A pair stands with a chick.
const COLONY = [
  { at: 0, size: 1 },
  { at: 0.62, size: 0.92 },
  { at: 1.2, size: 1.05 },
  { at: 1.85, size: 0.96 },
  { at: 2.4, size: 0.7 },
  { stand: [2.75, 0.75], face: 3.5, size: 1.08 },
  { stand: [2.95, -0.35], face: 2.9, size: 1 },
  { stand: [2.35, 0.2], face: 3.2, size: 0.55 },
];

function blob(
  color: string,
  size: [number, number, number],
  position: [number, number, number],
) {
  return paint(
    new THREE.IcosahedronGeometry(1, 1).scale(...size).translate(...position),
    color,
  );
}

function paint(geometry: THREE.BufferGeometry, color: string) {
  const flat = geometry.index ? geometry.toNonIndexed() : geometry;
  const { r, g, b } = new THREE.Color(color);
  const count = flat.attributes.position.count;
  flat.setAttribute(
    "color",
    new THREE.Float32BufferAttribute(
      Array.from({ length: count }, () => [r, g, b]).flat(),
      3,
    ),
  );
  return flat;
}

function join(parts: THREE.BufferGeometry[]) {
  const joined = mergeGeometries(parts)!;
  parts.forEach((part) => part.dispose());
  return joined;
}

// One penguin facing +x with its feet at the origin, about 1.5 units tall.
const penguinShape = () =>
  join([
    blob("#2e4053", [0.36, 0.56, 0.4], [0, 0.62, 0]),
    blob("#fffefa", [0.3, 0.46, 0.31], [0.12, 0.57, 0]),
    blob("#2e4053", [0.27, 0.27, 0.27], [0.02, 1.24, 0]),
    blob("#fffefa", [0.12, 0.13, 0.09], [0.19, 1.24, 0.12]),
    blob("#fffefa", [0.12, 0.13, 0.09], [0.19, 1.24, -0.12]),
    blob("#2e4053", [0.035, 0.045, 0.035], [0.3, 1.27, 0.13]),
    blob("#2e4053", [0.035, 0.045, 0.035], [0.3, 1.27, -0.13]),
    blob("#efa04f", [0.17, 0.05, 0.07], [0.32, 1.17, 0]),
    blob("#efa04f", [0.18, 0.05, 0.12], [0.14, 0.05, 0.17]),
    blob("#efa04f", [0.18, 0.05, 0.12], [0.14, 0.05, -0.17]),
  ]);

const floeShape = () =>
  join([
    paint(
      new THREE.CylinderGeometry(3.6, 3.9, 0.9, 11).translate(0, -0.45, 0),
      "#f4fafc",
    ),
    paint(
      new THREE.CylinderGeometry(POND, POND, 0.02, 9).translate(0, 0.02, 0),
      "#4fa3d8",
    ),
    blob("#ffffff", [0.6, 0.45, 0.5], [-2.7, 0.1, -1.5]),
    blob("#ffffff", [0.4, 0.3, 0.45], [-2.3, 0.05, -2.1]),
  ]);

export default function Penguins({
  paused,
  reducedMotion,
  flying,
  flight,
  onVisit,
}: {
  paused: boolean;
  reducedMotion: boolean;
  flying: boolean;
  flight: RefObject<FlightState>;
  onVisit: (id: PageId) => void;
}) {
  const bodies = useRef<THREE.InstancedMesh>(null);
  const flippers = useRef<THREE.InstancedMesh>(null);
  const time = useRef(0);
  const greeting = useRef(0);
  const placed = useRef(false);
  const penguin = useMemo(penguinShape, []);
  const floe = useMemo(floeShape, []);
  // Hangs from the shoulder, which is its origin.
  const flipper = useMemo(
    () => blob("#2e4053", [0.13, 0.31, 0.05], [0, -0.27, 0]),
    [],
  );
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        vertexColors: true,
        flatShading: true,
        roughness: 0.85,
      }),
    [],
  );
  useEffect(
    () => () => {
      for (const item of [penguin, floe, flipper, material]) item.dispose();
    },
    [penguin, floe, flipper, material],
  );
  const scratch = useMemo(
    () => ({
      body: new THREE.Object3D(),
      wing: new THREE.Object3D(),
      matrix: new THREE.Matrix4(),
    }),
    [],
  );
  useFrame((_, delta) => {
    if (
      !bodies.current ||
      !flippers.current ||
      paused ||
      (reducedMotion && placed.current)
    )
      return;
    placed.current = true;
    const dt = reducedMotion ? 0 : Math.min(delta, 0.1);
    time.current += dt;
    const near =
      flying && flight.current.normal.angleTo(south) < GREETING_RANGE;
    greeting.current = THREE.MathUtils.damp(
      greeting.current,
      near ? 1 : 0,
      4,
      dt,
    );
    const { body, wing, matrix } = scratch;
    COLONY.forEach((one, index) => {
      const step = time.current * 5 + index * 1.9;
      const walking = one.stand ? 0.25 : 1;
      if (one.stand) {
        body.position.set(one.stand[0], 0, one.stand[1]);
        body.rotation.set(0, one.face, 0);
      } else {
        const angle = one.at! + time.current * WALK_SPEED;
        body.position.set(Math.cos(angle) * PATH, 0, -Math.sin(angle) * PATH);
        body.rotation.set(0, angle + Math.PI / 2, 0);
      }
      body.rotateX(Math.sin(step) * 0.13 * walking);
      // Lean back a little, so their faces show from above.
      body.rotateZ(0.3);
      body.scale.setScalar(one.size * 1.15);
      body.updateMatrix();
      bodies.current!.setMatrixAt(index, body.matrix);
      const flap =
        0.3 + greeting.current * (0.75 + Math.sin(time.current * 13) * 0.5);
      for (const side of [1, -1]) {
        wing.position.set(0, 0.95, side * 0.35);
        wing.rotation.set(-side * flap, 0, 0);
        wing.updateMatrix();
        flippers.current!.setMatrixAt(
          index * 2 + (side === 1 ? 0 : 1),
          matrix.multiplyMatrices(body.matrix, wing.matrix),
        );
      }
    });
    bodies.current.instanceMatrix.needsUpdate = true;
    flippers.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <group
      name="Penguin_colony"
      position={[0, -FLOE_TOP, 0]}
      rotation={[Math.PI, 0, 0]}
      onClick={(event) => {
        if (event.delta > 5) return;
        event.stopPropagation();
        onVisit("penguins");
      }}
    >
      <mesh geometry={floe} material={material} />
      <instancedMesh
        ref={bodies}
        args={[penguin, material, COLONY.length]}
        frustumCulled={false}
      />
      <instancedMesh
        ref={flippers}
        args={[flipper, material, COLONY.length * 2]}
        frustumCulled={false}
      />
    </group>
  );
}
