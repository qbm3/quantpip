import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { symbols, type SymbolName } from "./symbols";

/** The order the coins travel in, with the metal of each one. */
const coins: { name: SymbolName; body: string; mark: string }[] = [
  { name: "USD", body: "#2f9e73", mark: "#c9f0dd" },
  { name: "AAPL", body: "#b9c0cc", mark: "#4a5364" },
  { name: "BTC", body: "#f0a63a", mark: "#fff0cf" },
  { name: "ETH", body: "#7c88e8", mark: "#e6e9ff" },
];

const RADIUS = 1.5;
const THICK = 0.36;
const HALF = 1.15; // half the width of the rail
const SPEED = 0.62; // distance per second, slow enough to read each coin
const COUNT = 8; // two of each coin; the gap between neighbours is the rail length divided by this

type View = { points: [number, number, number][]; camera: [number, number, number]; look: [number, number, number]; fov: number };

/** The rail sweeps down under the headline and up to the right. Phones get a shorter, shallower one. */
const wide: View = {
  points: [[-19, 5.6, -5], [-13, 3.6, -2.5], [-8.2, 0.7, -0.4], [-3.6, -2.7, 1], [1.4, -4.1, 1.2], [6, -2.5, 0.2], [9.4, 1.5, -1.6], [12.4, 5.6, -3.8], [17, 9.4, -6.5]],
  camera: [-3.4, 8.2, 18], look: [0, 1.55, 0], fov: 35,
};
const tall: View = {
  points: [[-21, 8, -8], [-13, 5.2, -4], [-8, 2.6, -1.6], [-4.2, -0.4, 0], [-0.4, -2.3, 0.6], [3.2, -1.4, 0], [5.8, 1.6, -1.4], [9, 5.4, -3.4], [13, 8.4, -5.4], [20, 12, -9]],
  camera: [-2, 7.4, 16], look: [0, 0.6, 0], fov: 34,
};

const LEAN = new THREE.Vector3(0.22, 0.04, 1);

function frameAt(curve: THREE.Curve<THREE.Vector3>, u: number) {
  const t = curve.getTangentAt(u);
  // The rail leans towards the viewer a little, so its surface can be seen.
  const across = LEAN.clone().addScaledVector(t, -LEAN.dot(t)).normalize();
  return { p: curve.getPointAt(u), t, across, up: new THREE.Vector3().crossVectors(across, t).normalize() };
}

/** Sweeps a closed outline of [across, up] points along the curve. */
function sweep(curve: THREE.Curve<THREE.Vector3>, outline: [number, number][], steps: number) {
  const position: number[] = [];
  const index: number[] = [];
  const n = outline.length;
  for (let i = 0; i <= steps; i++) {
    const { p, across, up } = frameAt(curve, i / steps);
    // Each side of the outline gets its own pair of points, which keeps the edges crisp.
    for (let k = 0; k < n; k++)
      for (const [a, b] of [outline[k], outline[(k + 1) % n]]) {
        const v = p.clone().addScaledVector(across, a).addScaledVector(up, b);
        position.push(v.x, v.y, v.z);
      }
  }
  const row = n * 2;
  for (let i = 0; i < steps; i++)
    for (let k = 0; k < n; k++) {
      const a = i * row + k * 2, b = a + 1, c = a + row, d = c + 1;
      index.push(a, c, b, b, c, d);
    }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

export function coinMesh(name: SymbolName, body: string, mark: string) {
  const metal = new THREE.MeshPhysicalMaterial({ color: body, metalness: 0.88, roughness: 0.3, clearcoat: 0.25, clearcoatRoughness: 0.3 });
  const face = new THREE.MeshPhysicalMaterial({ color: mark, metalness: 0.7, roughness: 0.3 });
  const group = new THREE.Group();

  // Profile of half a coin: raised rim, softened edge, sunken face.
  const h = THICK / 2;
  const profile = [[0, h - 0.15], [0.5, h - 0.142], [0.9, h - 0.115], [1.24, h - 0.075], [1.27, h - 0.02], [1.31, h], [1.44, h], [1.485, h - 0.02], [RADIUS, h - 0.06], [RADIUS, 0.06 - h], [1.485, 0.02 - h], [1.44, -h], [1.31, -h], [1.27, 0.02 - h], [1.24, 0.075 - h], [0, 0.15 - h]];
  const disc = new THREE.Mesh(new THREE.LatheGeometry(profile.map(([x, y]) => new THREE.Vector2(x, -y)), 96), metal);
  disc.rotation.x = Math.PI / 2;
  group.add(disc);

  const paths = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${symbols[name]}"/></svg>`).paths;
  const shapes = paths.flatMap((path) => path.toShapes());
  const relief = new THREE.ExtrudeGeometry(shapes, { depth: 1.1, bevelEnabled: true, bevelThickness: 0.35, bevelSize: 0.22, bevelSegments: 3, curveSegments: 14 });
  relief.center();
  const scale = (name === "BTC" ? 2 : 1.62) / 24;
  const front = new THREE.Mesh(relief, face);
  front.scale.set(scale, -scale, scale);
  front.position.z = h - 0.09;
  group.add(front);

  // The grooves around the edge of a coin.
  const grooves = new THREE.InstancedMesh(new THREE.BoxGeometry(0.03, 0.035, THICK - 0.13), metal, 110);
  const m = new THREE.Matrix4();
  for (let i = 0; i < 110; i++) {
    const a = (i / 110) * Math.PI * 2;
    m.makeRotationZ(a - Math.PI / 2).setPosition(Math.cos(a) * RADIUS, Math.sin(a) * RADIUS, 0);
    grooves.setMatrixAt(i, m);
  }
  group.add(grooves);
  group.traverse((o) => { o.castShadow = true; o.receiveShadow = true; });
  return group;
}

export function createRail(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
  scene.environmentIntensity = 0.58;
  const sun = new THREE.DirectionalLight("#ffffff", 3.6);
  sun.position.set(-5, 14, 11);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -17, right: 17, top: 13, bottom: -13, near: 1, far: 45 });
  sun.shadow.camera.updateProjectionMatrix();
  scene.add(sun);

  const deck = new THREE.MeshPhysicalMaterial({ color: "#c3d2f7", metalness: 0.3, roughness: 0.4, side: THREE.DoubleSide });
  const trim = new THREE.MeshPhysicalMaterial({ color: "#173fc4", metalness: 0.5, roughness: 0.3, side: THREE.DoubleSide });
  const line = new THREE.MeshStandardMaterial({ color: "#4a6fe0", metalness: 0.2, roughness: 0.5 });

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  const riders = Array.from({ length: COUNT }, (_, i) => {
    const spec = coins[i % coins.length];
    const mesh = coinMesh(spec.name, spec.body, spec.mark);
    scene.add(mesh);
    return mesh;
  });

  let rail = new THREE.Group();
  let curve = new THREE.CatmullRomCurve3();
  let length = 1;
  let upright: number[] = [];
  let shown: View | null = null;

  function lay(view: View) {
    shown = view;
    scene.remove(rail);
    rail.traverse((o) => { if (o instanceof THREE.Mesh) o.geometry.dispose(); });
    rail = new THREE.Group();
    curve = new THREE.CatmullRomCurve3(view.points.map((p) => new THREE.Vector3(...p)), false, "centripetal");
    curve.arcLengthDivisions = 600;
    length = curve.getLength();
    upright = riders.map((_, i) => { const t = curve.getTangentAt(i / COUNT); return Math.atan2(t.y, Math.hypot(t.x, t.z)); });
    const box = (a0: number, a1: number, b0: number, b1: number): [number, number][] => [[a0, b0], [a0, b1], [a1, b1], [a1, b0]];
    const add = (outline: [number, number][], material: THREE.Material) => {
      const mesh = new THREE.Mesh(sweep(curve, outline, 260), material);
      mesh.castShadow = mesh.receiveShadow = true;
      rail.add(mesh);
    };
    add(box(-HALF, HALF, -0.2, 0), deck);
    add(box(HALF, HALF + 0.13, -0.27, 0.13), trim);
    add(box(-HALF - 0.13, -HALF, -0.27, 0.13), trim);
    // Two guides that hold the coin upright.
    add(box(0.24, 0.36, 0, 0.13), trim);
    add(box(-0.36, -0.24, 0, 0.13), trim);

    // Marks along the deck, spaced like the scale beside a price chart.
    const total = Math.floor(length / 0.42);
    const ticks = new THREE.InstancedMesh(new THREE.BoxGeometry(0.035, 0.012, 1), line, total);
    const m = new THREE.Matrix4();
    for (let i = 0; i < total; i++) {
      const f = frameAt(curve, (i + 0.5) / total);
      const size = i % 5 === 0 ? 0.62 : 0.26;
      m.makeBasis(f.t, f.up, f.across.clone().multiplyScalar(size));
      m.setPosition(f.p.clone().addScaledVector(f.across, HALF - size / 2 - 0.06).addScaledVector(f.up, 0.006));
      ticks.setMatrixAt(i, m);
    }
    rail.add(ticks);
    scene.add(rail);
  }

  const basis = new THREE.Matrix4();
  function draw(seconds: number) {
    riders.forEach((coin, i) => {
      const start = (i / COUNT) * length;
      const s = (start + seconds * SPEED) % length;
      const f = frameAt(curve, s / length);
      basis.makeBasis(f.t, f.up, f.across);
      coin.quaternion.setFromRotationMatrix(basis);
      // Rolls without slipping: it turns by exactly the distance it has covered. Every coin starts upright.
      coin.rotateZ(-(s - start) / RADIUS - upright[i]);
      coin.position.copy(f.p).addScaledVector(f.up, RADIUS + 0.02);
    });
    renderer.render(scene, camera);
  }

  function resize(width: number, height: number, ratio: number) {
    const view = width < 760 ? tall : wide;
    if (view !== shown) lay(view);
    renderer.setPixelRatio(ratio);
    renderer.setSize(width, height, false);
    camera.fov = view.fov;
    camera.aspect = width / height;
    // Very wide windows zoom out sideways only as far as the rail reaches.
    camera.position.set(...view.camera);
    camera.lookAt(...view.look);
    camera.updateProjectionMatrix();
  }

  function dispose() {
    scene.traverse((o) => { if (o instanceof THREE.Mesh) o.geometry.dispose(); });
    pmrem.dispose();
    renderer.dispose();
  }

  return { draw, resize, dispose };
}
