'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

function Orbit({ radius, tilt, speed, color, size }: { radius: number; tilt: [number, number, number]; speed: number; color: string; size: number }) {
  const pivot = useRef<THREE.Group>(null!);
  useFrame((_, dt) => {
    pivot.current.rotation.z += dt * speed;
  });
  return (
    <group rotation={tilt}>
      <mesh>
        <torusGeometry args={[radius, 0.008, 16, 200]} />
        <meshBasicMaterial color={color} transparent opacity={0.55} />
      </mesh>
      <group ref={pivot}>
        <mesh position={[radius, 0, 0]}>
          <sphereGeometry args={[size, 32, 32]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.6} />
        </mesh>
      </group>
    </group>
  );
}

function DataShell() {
  const ref = useRef<THREE.Points>(null!);
  const positions = useMemo(() => {
    const n = 900;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const r = 2.7 + Math.random() * 0.9;
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(p) * Math.cos(t);
      arr[i * 3 + 1] = r * Math.sin(p) * Math.sin(t);
      arr[i * 3 + 2] = r * Math.cos(p);
    }
    return arr;
  }, []);
  useFrame((_, dt) => {
    ref.current.rotation.y -= dt * 0.05;
    ref.current.rotation.x += dt * 0.02;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.035} color="#8b5cf6" transparent opacity={0.75} sizeAttenuation />
    </points>
  );
}

function Core() {
  const group = useRef<THREE.Group>(null!);
  const wire = useRef<THREE.Mesh>(null!);
  useFrame((state, dt) => {
    const { pointer } = state;
    const g = group.current;
    g.rotation.y += dt * 0.12;
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -pointer.y * 0.35, 0.05);
    g.position.x = THREE.MathUtils.lerp(g.position.x, pointer.x * 0.35, 0.05);
    g.position.y = THREE.MathUtils.lerp(g.position.y, pointer.y * 0.2, 0.05);
    wire.current.rotation.y -= dt * 0.25;
    wire.current.rotation.z += dt * 0.1;
  });
  return (
    <group ref={group}>
      <Float speed={2} rotationIntensity={0.6} floatIntensity={1.1}>
        <mesh>
          <icosahedronGeometry args={[1.3, 64]} />
          <MeshDistortMaterial
            color="#a78bfa"
            emissive="#ff2e93"
            emissiveIntensity={0.28}
            roughness={0.08}
            metalness={0.55}
            distort={0.42}
            speed={2.2}
          />
        </mesh>
        <mesh ref={wire} scale={1.8}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial color="#00c2ff" wireframe transparent opacity={0.35} />
        </mesh>
      </Float>
      <Orbit radius={2.2} tilt={[1.2, 0.2, 0]} speed={0.9} color="#ff2e93" size={0.09} />
      <Orbit radius={2.55} tilt={[1.7, -0.6, 0.3]} speed={-0.6} color="#00c2ff" size={0.07} />
      <Orbit radius={2.9} tilt={[0.6, 0.9, 0]} speed={0.45} color="#ffb800" size={0.08} />
      <DataShell />
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 7], fov: 45 }} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 3, 4]} intensity={3} color="#ff2e93" />
      <directionalLight position={[-5, -2, 3]} intensity={3} color="#00c2ff" />
      <directionalLight position={[0, 6, 2]} intensity={1.8} color="#ffffff" />
      <Core />
      <Sparkles count={90} scale={[8, 6, 5]} size={4} speed={0.5} color="#ff2e93" />
      <Sparkles count={90} scale={[8, 6, 5]} size={3} speed={0.35} color="#00c2ff" />
      <Sparkles count={50} scale={[8, 6, 5]} size={5} speed={0.3} color="#ffd60a" />
    </Canvas>
  );
}
