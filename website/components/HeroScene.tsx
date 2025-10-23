'use client';

import { Canvas } from '@react-three/fiber';
import {
  Environment,
  Float,
  Html,
  MeshDistortMaterial,
  OrbitControls,
  PerspectiveCamera,
  RandomizedLight,
} from '@react-three/drei';
import { Suspense, useMemo } from 'react';

type FloatingShapeProps = {
  position: [number, number, number];
  speed?: number;
  rotation?: [number, number, number];
};

function FloatingShape({
  position,
  speed = 3,
  rotation = [0, 0, 0],
}: FloatingShapeProps) {
  const color = useMemo(() => {
    const palette = ['#8cb4ff', '#e28aff', '#9ef1ff', '#ffcf7d'];
    return palette[Math.floor(Math.random() * palette.length)];
  }, []);

  return (
    <Float
      position={position}
      speed={speed}
      rotationIntensity={0.4}
      floatIntensity={1.6}
      rotation={rotation}
    >
      <mesh castShadow>
        <icosahedronGeometry args={[0.4, 1]} />
        <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
      </mesh>
    </Float>
  );
}

function CoreArtifact() {
  return (
    <Float speed={2.5} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh castShadow scale={1.7}>
        <torusKnotGeometry args={[0.9, 0.28, 256, 32]} />
        <MeshDistortMaterial
          color="#6f59ff"
          metalness={0.95}
          roughness={0.15}
          distort={0.24}
          speed={3}
          envMapIntensity={1}
        />
      </mesh>
    </Float>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0">
      <Canvas shadows dpr={[1, 1.8]}>
        <color attach="background" args={['#040514']} />
        <fog attach="fog" args={['#040514', 12, 28]} />
        <PerspectiveCamera makeDefault position={[0, 1.4, 8]} fov={32} />
        <ambientLight intensity={0.6} />
        <RandomizedLight
          amount={6}
          radius={10}
          ambient={0.4}
          intensity={0.5}
          position={[3, 4, 5]}
          bias={0.0001}
        />
        <spotLight
          position={[-7, 8, 4]}
          angle={0.5}
          penumbra={1}
          intensity={1000}
          distance={40}
          castShadow
          color="#8ac6ff"
        />
        <Suspense
          fallback={
            <Html center>
              <div className="rounded-full bg-white/10 px-4 py-2 text-xs tracking-[0.3em] text-white/70 backdrop-blur">
                LOADING
              </div>
            </Html>
          }
        >
          <group position={[0, 0, 0]}>
            <CoreArtifact />
            <FloatingShape position={[1.6, 1.8, 1.2]} speed={2} rotation={[0.8, 0.2, 0.4]} />
            <FloatingShape position={[-1.8, -0.4, 0.6]} speed={3.4} rotation={[0.2, 0.6, 0.2]} />
            <FloatingShape position={[0.6, -1.5, -0.7]} speed={2.8} rotation={[0.4, 0.1, 0.6]} />
            <FloatingShape position={[-2, 1.4, -1.6]} speed={3.1} rotation={[0.2, 0.8, 0.3]} />
          </group>
          <Environment preset="city" />
        </Suspense>
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.6}
          minPolarAngle={Math.PI / 3.2}
          maxPolarAngle={Math.PI / 1.9}
        />
      </Canvas>
    </div>
  );
}
