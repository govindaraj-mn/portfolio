"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * "Neural core" — the hero visual.
 *
 *  - A Fibonacci sphere of nodes (the model / knowledge layer)
 *  - Nearest-neighbour edges between nodes (connected systems)
 *  - Gold packets travelling along edges (data flowing through workflows)
 *  - A fresnel-lit inner core and slow wireframe shell (the reasoning engine)
 *  - Three tilted orbits with satellites (integrations: APIs, data, tools)
 *  - A faint outer dust field for depth
 *
 * Everything is built from raw BufferGeometry + small shaders, so the scene
 * stays light (no helper libraries) and runs smoothly on laptops and phones.
 */

const GOLD = new THREE.Color("#d7b979");
const ICE = new THREE.Color("#a9c1ea");
const WHITE = new THREE.Color("#f3efe6");

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function fibonacciSphere(count: number, radius: number, rand: () => number) {
  const pts: THREE.Vector3[] = [];
  const phi = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = phi * i;
    const jitter = 1 + (rand() - 0.5) * 0.07;
    pts.push(new THREE.Vector3(Math.cos(theta) * r, y, Math.sin(theta) * r).multiplyScalar(radius * jitter));
  }
  return pts;
}

const pointVertex = /* glsl */ `
  attribute float aSize;
  attribute vec3 aColor;
  attribute float aPhase;
  uniform float uTime;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    float twinkle = 0.65 + 0.35 * sin(uTime * 1.3 + aPhase);
    gl_PointSize = min(aSize * uPixelRatio * (26.0 / -mv.z) * (0.85 + 0.15 * twinkle), 28.0 * uPixelRatio);
    // fade nodes on the far side of the sphere for depth
    vAlpha = smoothstep(-10.5, -4.5, mv.z) * (1.0 - smoothstep(-2.5, -0.5, mv.z)) * twinkle;
    vColor = aColor;
  }
`;

const pointFragment = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float core = smoothstep(0.5, 0.0, d);
    float glow = pow(core, 2.6);
    gl_FragColor = vec4(vColor * (0.55 + glow), glow * vAlpha);
  }
`;

const fresnelVertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;

const fresnelFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    float f = pow(1.0 - max(dot(vNormal, vView), 0.0), 2.4);
    float breathe = 0.85 + 0.15 * sin(uTime * 0.9);
    gl_FragColor = vec4(uColor * f * 1.4, f * 0.9 * breathe);
  }
`;

function makeGlowTexture() {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255,246,222,1)");
  g.addColorStop(0.18, "rgba(240,214,160,0.85)");
  g.addColorStop(0.45, "rgba(201,169,110,0.22)");
  g.addColorStop(1, "rgba(201,169,110,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makePointsMaterial(dpr: number) {
  return new THREE.ShaderMaterial({
    vertexShader: pointVertex,
    fragmentShader: pointFragment,
    uniforms: { uTime: { value: 0 }, uPixelRatio: { value: dpr } },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}

function buildPointAttributes(
  positions: THREE.Vector3[],
  sizeFor: (i: number) => number,
  colorFor: (i: number) => THREE.Color,
  rand: () => number,
) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(positions.length * 3);
  const size = new Float32Array(positions.length);
  const color = new Float32Array(positions.length * 3);
  const phase = new Float32Array(positions.length);
  positions.forEach((p, i) => {
    pos.set([p.x, p.y, p.z], i * 3);
    size[i] = sizeFor(i);
    const c = colorFor(i);
    color.set([c.r, c.g, c.b], i * 3);
    phase[i] = rand() * Math.PI * 2;
  });
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
  geo.setAttribute("aColor", new THREE.BufferAttribute(color, 3));
  geo.setAttribute("aPhase", new THREE.BufferAttribute(phase, 1));
  return geo;
}

type Props = { pointer: React.RefObject<{ x: number; y: number }>; compact: boolean };

export default function NeuralCore({ pointer, compact }: Props) {
  const root = useRef<THREE.Group>(null);
  const sphere = useRef<THREE.Group>(null);
  const shell = useRef<THREE.LineSegments>(null);
  const orbits = useRef<THREE.Group>(null);
  const packetsRef = useRef<THREE.Points>(null);
  const { gl } = useThree();
  const dpr = Math.min(gl.getPixelRatio(), 2);

  const scene = useMemo(() => {
    const rand = seeded(7);
    const NODE_COUNT = compact ? 260 : 420;
    const RADIUS = 2.15;
    const nodes = fibonacciSphere(NODE_COUNT, RADIUS, rand);

    // ── Nodes ─────────────────────────────────────────────────────────
    const hubs = new Set<number>();
    while (hubs.size < Math.round(NODE_COUNT * 0.06)) hubs.add(Math.floor(rand() * NODE_COUNT));
    const nodeGeo = buildPointAttributes(
      nodes,
      (i) => (hubs.has(i) ? 4.2 : 1.8 + rand() * 1.4),
      (i) => (hubs.has(i) ? GOLD : WHITE.clone().lerp(ICE, rand() * 0.8)),
      rand,
    );

    // ── Edges (k nearest neighbours) ──────────────────────────────────
    const edges: [number, number][] = [];
    const seen = new Set<string>();
    const K = 3;
    for (let i = 0; i < nodes.length; i++) {
      const dists = nodes
        .map((p, j) => ({ j, d: j === i ? Infinity : p.distanceToSquared(nodes[i]) }))
        .sort((a, b) => a.d - b.d)
        .slice(0, K);
      for (const { j } of dists) {
        const key = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (!seen.has(key)) {
          seen.add(key);
          edges.push([i, j]);
        }
      }
    }
    // a handful of long "cross-system" chords through the interior
    const chordStart = edges.length;
    for (let c = 0; c < (compact ? 10 : 18); c++) {
      const a = [...hubs][Math.floor(rand() * hubs.size)];
      const b = [...hubs][Math.floor(rand() * hubs.size)];
      if (a !== b) edges.push([a, b]);
    }
    const edgePos = new Float32Array(edges.length * 6);
    const edgeCol = new Float32Array(edges.length * 6);
    edges.forEach(([a, b], i) => {
      const pa = nodes[a];
      const pb = nodes[b];
      edgePos.set([pa.x, pa.y, pa.z, pb.x, pb.y, pb.z], i * 6);
      const chord = i >= chordStart;
      const c = chord ? GOLD : ICE;
      const k = chord ? 0.32 : 0.16;
      edgeCol.set([c.r * k, c.g * k, c.b * k, c.r * k, c.g * k, c.b * k], i * 6);
    });
    const edgeGeo = new THREE.BufferGeometry();
    edgeGeo.setAttribute("position", new THREE.BufferAttribute(edgePos, 3));
    edgeGeo.setAttribute("color", new THREE.BufferAttribute(edgeCol, 3));

    // ── Packets travelling along edges ────────────────────────────────
    const PACKETS = compact ? 36 : 64;
    const packetState = Array.from({ length: PACKETS }, () => ({
      edge: Math.floor(rand() * edges.length),
      t: rand(),
      speed: 0.25 + rand() * 0.55,
    }));
    const packetGeo = buildPointAttributes(
      packetState.map(() => new THREE.Vector3()),
      () => 3.2,
      () => GOLD,
      rand,
    );

    // ── Outer dust ────────────────────────────────────────────────────
    const DUST = compact ? 380 : 700;
    const dust: THREE.Vector3[] = [];
    for (let i = 0; i < DUST; i++) {
      const r = 3.4 + rand() * 4.2;
      const u = rand() * 2 - 1;
      const th = rand() * Math.PI * 2;
      const s = Math.sqrt(1 - u * u);
      dust.push(new THREE.Vector3(Math.cos(th) * s * r, u * r * 0.7, Math.sin(th) * s * r));
    }
    const dustGeo = buildPointAttributes(
      dust,
      () => 0.6 + rand() * 0.9,
      () => (rand() > 0.85 ? GOLD : ICE),
      rand,
    );

    // ── Wireframe shell ───────────────────────────────────────────────
    const shellGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.15, 1));

    // ── Orbits ────────────────────────────────────────────────────────
    const orbitDefs = [
      { r: 2.85, tilt: [1.2, 0.2, 0.3], speed: 0.22 },
      { r: 3.25, tilt: [0.4, 0.9, -0.2], speed: -0.15 },
      { r: 3.65, tilt: [-0.7, 0.3, 0.9], speed: 0.1 },
    ].map((o) => {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 160; i++) {
        const a = (i / 160) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * o.r, 0, Math.sin(a) * o.r));
      }
      return { ...o, geo: new THREE.BufferGeometry().setFromPoints(pts) };
    });

    return { nodes, edges, nodeGeo, edgeGeo, packetGeo, packetState, dustGeo, shellGeo, orbitDefs };
  }, [compact]);

  const materials = useMemo(
    () => ({
      nodes: makePointsMaterial(dpr),
      packets: makePointsMaterial(dpr),
      dust: makePointsMaterial(dpr),
      edges: new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
      shell: new THREE.LineBasicMaterial({ color: GOLD, transparent: true, opacity: 0.28 }),
      orbit: new THREE.LineBasicMaterial({ color: ICE, transparent: true, opacity: 0.12 }),
      core: new THREE.ShaderMaterial({
        vertexShader: fresnelVertex,
        fragmentShader: fresnelFragment,
        uniforms: { uColor: { value: GOLD }, uTime: { value: 0 } },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
      glow: new THREE.SpriteMaterial({
        map: makeGlowTexture(),
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    }),
    [dpr],
  );

  const tmp = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const dt = Math.min(delta, 0.05);
    materials.nodes.uniforms.uTime.value = t;
    materials.packets.uniforms.uTime.value = t;
    materials.dust.uniforms.uTime.value = t;
    materials.core.uniforms.uTime.value = t;

    if (sphere.current) sphere.current.rotation.y += dt * 0.06;
    if (shell.current) {
      shell.current.rotation.x -= dt * 0.08;
      shell.current.rotation.y -= dt * 0.11;
    }
    if (orbits.current) {
      orbits.current.children.forEach((child, i) => {
        const def = scene.orbitDefs[i];
        const sat = child.children[1];
        if (def && sat) {
          const a = t * def.speed * 2 + i * 2.1;
          sat.position.set(Math.cos(a) * def.r, 0, Math.sin(a) * def.r);
        }
      });
    }

    // packets
    const attr = packetsRef.current?.geometry.getAttribute("position") as THREE.BufferAttribute | undefined;
    if (attr) {
      scene.packetState.forEach((p, i) => {
        p.t += dt * p.speed;
        if (p.t >= 1) {
          // hop to a connected edge so packets appear to route through the graph
          const [, end] = scene.edges[p.edge];
          const next = scene.edges.findIndex(([a], idx) => a === end && idx !== p.edge);
          p.edge = next >= 0 ? next : Math.floor(Math.random() * scene.edges.length);
          p.t = 0;
        }
        const [a, b] = scene.edges[p.edge];
        tmp.lerpVectors(scene.nodes[a], scene.nodes[b], p.t);
        attr.setXYZ(i, tmp.x, tmp.y, tmp.z);
      });
      attr.needsUpdate = true;
    }

    // pointer parallax, eased
    if (root.current) {
      const px = pointer.current?.x ?? 0;
      const py = pointer.current?.y ?? 0;
      root.current.rotation.y += (px * 0.35 - root.current.rotation.y) * 0.04;
      root.current.rotation.x += (-py * 0.22 - root.current.rotation.x) * 0.04;
    }
  });

  return (
    <group ref={root} scale={compact ? 0.9 : 0.86}>
      <points geometry={scene.dustGeo} material={materials.dust} />
      <group ref={sphere} rotation={[0.35, 0, 0.12]}>
        <lineSegments geometry={scene.edgeGeo} material={materials.edges} />
        <points geometry={scene.nodeGeo} material={materials.nodes} />
        <points ref={packetsRef} geometry={scene.packetGeo} material={materials.packets} frustumCulled={false} />
      </group>
      <lineSegments ref={shell} geometry={scene.shellGeo} material={materials.shell} />
      <mesh material={materials.core}>
        <sphereGeometry args={[0.78, 48, 48]} />
      </mesh>
      <sprite material={materials.glow} scale={[1.5, 1.5, 1]} />
      <group ref={orbits}>
        {scene.orbitDefs.map((o, i) => (
          <group key={i} rotation={o.tilt as [number, number, number]}>
            <lineLoop geometry={o.geo} material={materials.orbit} />
            <sprite material={materials.glow} scale={[0.32, 0.32, 1]} />
          </group>
        ))}
      </group>
    </group>
  );
}
