"use client";

import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function MorphingMesh() {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireframeRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  // Mouse tracking variables for parallax movement
  const targetX = useRef(0);
  const targetY = useRef(0);

  // Track mouse coordinates on window
  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse coordinates (-1 to 1)
      targetX.current = (e.clientX / window.innerWidth) * 2 - 1;
      targetY.current = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame((state) => {
    if (!meshRef.current || !wireframeRef.current) return;

    const time = state.clock.getElapsedTime();

    // Auto-rotation
    meshRef.current.rotation.x = time * 0.15;
    meshRef.current.rotation.y = time * 0.15;

    wireframeRef.current.rotation.x = -time * 0.08;
    wireframeRef.current.rotation.y = -time * 0.08;

    // React to mouse positioning with smooth interpolation (lerp)
    meshRef.current.position.x = THREE.MathUtils.lerp(
      meshRef.current.position.x,
      targetX.current * 0.4,
      0.05
    );
    meshRef.current.position.y = THREE.MathUtils.lerp(
      meshRef.current.position.y,
      targetY.current * 0.4,
      0.05
    );

    wireframeRef.current.position.x = meshRef.current.position.x;
    wireframeRef.current.position.y = meshRef.current.position.y;
  });

  return (
    <group>
      {/* Central Morphing Solid Mesh */}
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        scale={hovered ? 1.6 : 1.5}
      >
        <sphereGeometry args={[1, 64, 64]} />
        <MeshDistortMaterial
          color={hovered ? "#8B5CF6" : "#4F8CFF"}
          attach="material"
          distort={0.4}
          speed={3}
          roughness={0.1}
          metalness={0.8}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Pulsing Digital Wireframe Shell */}
      <mesh ref={wireframeRef} scale={hovered ? 1.75 : 1.65}>
        <sphereGeometry args={[1.02, 24, 24]} />
        <meshBasicMaterial
          color={hovered ? "#00E5FF" : "#4F8CFF"}
          wireframe
          transparent
          opacity={hovered ? 0.35 : 0.2}
        />
      </mesh>
    </group>
  );
}

// Particle field helper
function ParticleField({ count = 150 }) {
  const pointsRef = useRef<THREE.Points>(null);

  // Generate random positions
  const particlesPosition = React.useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return positions;
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = time * 0.02;
    pointsRef.current.rotation.x = time * 0.01;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[particlesPosition, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#00E5FF"
        sizeAttenuation
        transparent
        opacity={0.6}
        depthWrite={false}
      />
    </points>
  );
}

export default function HeroCanvas() {
  return (
    <div className="w-full h-full relative z-10 select-none">
      <Canvas camera={{ position: [0, 0, 3.5], fov: 60 }} dpr={[1, 2]}>
        <ambientLight intensity={0.2} />
        
        {/* Colorful Point Lights representing primary/secondary palettes */}
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#4F8CFF" />
        <pointLight position={[-10, -10, -10]} intensity={1.0} color="#8B5CF6" />
        <pointLight position={[0, 0, 5]} intensity={0.5} color="#00E5FF" />
        
        <MorphingMesh />
        <ParticleField count={200} />
        
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>

      {/* Floating Mouse Glow Filter backdrop */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/20 rounded-full blur-3xl pointer-events-none z-0" />
    </div>
  );
}
