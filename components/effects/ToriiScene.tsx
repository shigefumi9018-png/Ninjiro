'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, MeshReflectorMaterial, Sparkles } from '@react-three/drei';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

const SHU = '#e03c1f';
const SUMI = '#141210';
const KIN = '#c9a55a';

function Torii() {
  const red = <meshStandardMaterial color={SHU} roughness={0.42} metalness={0.08} emissive="#3a0800" emissiveIntensity={0.6} />;
  const black = <meshStandardMaterial color={SUMI} roughness={0.6} />;
  return (
    <group>
      {[-1.25, 1.25].map((x) => (
        <group key={x}>
          <mesh position={[x, 1.6, 0]} castShadow>
            <cylinderGeometry args={[0.15, 0.18, 3.2, 28]} />
            {red}
          </mesh>
          <mesh position={[x, 0.12, 0]}>
            <cylinderGeometry args={[0.22, 0.24, 0.24, 28]} />
            {black}
          </mesh>
        </group>
      ))}
      {/* kasagi (black top beam with upturned ends) */}
      <mesh position={[0, 3.38, 0]}>
        <boxGeometry args={[3.7, 0.17, 0.38]} />
        {black}
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 2.05, 3.45, 0]} rotation={[0, 0, s * 0.2]}>
          <boxGeometry args={[0.55, 0.17, 0.38]} />
          {black}
        </mesh>
      ))}
      {/* shimaki */}
      <mesh position={[0, 3.2, 0]}>
        <boxGeometry args={[3.5, 0.2, 0.32]} />
        {red}
      </mesh>
      {/* nuki */}
      <mesh position={[0, 2.6, 0]}>
        <boxGeometry args={[3.15, 0.15, 0.22]} />
        {red}
      </mesh>
      {/* gakuzuka plaque */}
      <mesh position={[0, 2.9, 0.02]}>
        <boxGeometry args={[0.36, 0.44, 0.14]} />
        <meshStandardMaterial color="#e8c46a" metalness={0.3} roughness={0.35} emissive="#c9a55a" emissiveIntensity={0.9} />
      </mesh>
    </group>
  );
}

function Spirit() {
  const wire = useRef<THREE.Mesh>(null!);
  const core = useRef<THREE.Mesh>(null!);
  useFrame((state, dt) => {
    wire.current.rotation.y += dt * 0.5;
    wire.current.rotation.x += dt * 0.2;
    const s = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.06;
    core.current.scale.setScalar(s);
  });
  return (
    <Float speed={2} floatIntensity={0.8} rotationIntensity={0.3}>
      <group position={[0, 1.45, 0]}>
        <mesh ref={wire}>
          <icosahedronGeometry args={[0.62, 1]} />
          <meshBasicMaterial color={KIN} wireframe transparent opacity={0.75} />
        </mesh>
        <mesh ref={core}>
          <sphereGeometry args={[0.28, 32, 32]} />
          <meshBasicMaterial color="#ffe2a0" toneMapped={false} />
        </mesh>
        <pointLight color="#ffcf7a" intensity={6} distance={6} decay={1.4} />
      </group>
    </Float>
  );
}

function Petals({ count = 150 }: { count?: number }) {
  const mesh = useRef<THREE.InstancedMesh>(null!);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const data = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        x: THREE.MathUtils.randFloatSpread(16),
        y: Math.random() * 8,
        z: THREE.MathUtils.randFloat(-5, 4),
        vy: THREE.MathUtils.randFloat(0.25, 0.6),
        rx: Math.random() * 6,
        ry: Math.random() * 6,
        sp: THREE.MathUtils.randFloat(0.6, 1.6),
        ph: Math.random() * 6,
      })),
    [count]
  );
  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    data.forEach((p, i) => {
      p.y -= p.vy * dt;
      p.x += Math.sin(t * p.sp + p.ph) * dt * 0.4 + dt * 0.15;
      p.rx += dt * p.sp;
      p.ry += dt * p.sp * 0.7;
      if (p.y < 0) {
        p.y = 8;
        p.x = THREE.MathUtils.randFloatSpread(16);
      }
      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(p.rx, p.ry, 0);
      dummy.scale.set(0.7, 1.15, 1);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <circleGeometry args={[0.075, 14]} />
      <meshBasicMaterial color="#ffa3ba" side={THREE.DoubleSide} transparent opacity={0.92} fog={false} />
    </instancedMesh>
  );
}

function Mountains() {
  const peaks: [number, number, number, number][] = [
    [-7, -12, 4.2, 6.5],
    [-2.5, -14, 5.2, 8],
    [3.5, -13, 4.6, 7],
    [8.5, -12, 4, 6],
    [-10, -10, 3, 4.5],
    [12, -11, 3.4, 5],
  ];
  return (
    <group>
      {peaks.map(([x, z, r, h], i) => (
        <mesh key={i} position={[x, h / 2 - 0.2, z]}>
          <coneGeometry args={[r, h, 5]} />
          <meshStandardMaterial color={i % 2 ? '#1c2235' : '#232a40'} roughness={1} flatShading />
        </mesh>
      ))}
    </group>
  );
}

function Rig() {
  const { camera, size } = useThree();
  const narrow = size.width < 760;
  const placed = useRef(false);
  useFrame((state) => {
    if (!placed.current) {
      placed.current = true;
      camera.position.set(narrow ? 0 : -1.4, narrow ? 2.2 : 1.7, narrow ? 12 : 9.5);
    }
    const tx = state.pointer.x * 0.7 + (narrow ? 0 : -1.4);
    const ty = (narrow ? 2.2 : 1.7) + state.pointer.y * 0.35;
    const tz = narrow ? 12 : 9.5;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, tx, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, ty, 0.04);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, tz, 0.06);
    camera.lookAt(narrow ? 0 : -1.2, narrow ? 0.4 : 1.8, 0);
  });
  return null;
}

export default function ToriiScene() {
  const narrow = typeof window !== 'undefined' && window.innerWidth < 760;
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: narrow ? [0, 2.2, 12] : [-1.4, 1.7, 9.5], fov: 42 }}
      gl={{ alpha: true, antialias: true }}
      onCreated={({ camera }) => camera.lookAt(narrow ? 0 : -1.2, narrow ? 0.4 : 1.8, 0)}
    >
      <fog attach="fog" args={['#100e0c', 9, 26]} />
      <ambientLight intensity={0.55} />
      <hemisphereLight args={['#ffd9c4', '#1e3157', 0.6]} />
      <directionalLight position={[-4, 6, 6]} intensity={1.6} color="#ffe6cc" />
      <Rig />
      <group position={[0, 0, 0]}>
        {/* the rising sun behind the gate */}
        <mesh position={[0.4, 3.1, -8]}>
          <circleGeometry args={[2.9, 64]} />
          <meshBasicMaterial color={SHU} toneMapped={false} fog={false} />
        </mesh>
        <mesh position={[0.4, 3.1, -8.1]}>
          <circleGeometry args={[4.2, 64]} />
          <meshBasicMaterial color={SHU} transparent opacity={0.12} toneMapped={false} fog={false} />
        </mesh>
        <Mountains />
        <Torii />
        <Spirit />
        <Petals />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
          <planeGeometry args={[60, 60]} />
          <MeshReflectorMaterial
            blur={[300, 90]}
            resolution={512}
            mixBlur={1}
            mixStrength={1.6}
            roughness={0.85}
            depthScale={1}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color="#0d0c0b"
            metalness={0.55}
            mirror={0.6}
          />
        </mesh>
      </group>
      <Sparkles count={70} scale={[12, 6, 6]} position={[0, 3, 0]} size={3.5} speed={0.35} color="#f3d58a" />
    </Canvas>
  );
}
