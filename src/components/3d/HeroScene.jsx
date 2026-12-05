import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

// Abstract Geometric Sculpture Component
function AbstractSculpture() {
  const groupRef = useRef();
  const ringRef = useRef();
  const octahedronRef = useRef();
  const torusRef = useRef();

  // Smooth continuous rotation & subtle mouse tracking using state.clock.elapsedTime
  useFrame((state) => {
    const { x, y } = state.pointer;
    const elapsedTime = state.clock.getElapsedTime();
    
    // Group subtle rotation based on mouse pointer
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, x * 0.4 + elapsedTime * 0.15, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -y * 0.4, 0.05);
    }

    // Individual component rotations for depth
    if (ringRef.current) {
      ringRef.current.rotation.x += 0.005;
      ringRef.current.rotation.y += 0.008;
    }
    if (octahedronRef.current) {
      octahedronRef.current.rotation.y -= 0.01;
      octahedronRef.current.rotation.z += 0.005;
    }
    if (torusRef.current) {
      torusRef.current.rotation.x += 0.007;
      torusRef.current.rotation.z -= 0.004;
    }
  });

  return (
    <group ref={groupRef} dispose={null}>
      <Float speed={2.5} rotationIntensity={0.6} floatIntensity={1.2}>
        
        {/* Central Chrome Octahedron */}
        <mesh ref={octahedronRef} scale={1.3}>
          <octahedronGeometry args={[1.2, 0]} />
          <meshStandardMaterial
            color="#A78BFA"
            metalness={0.95}
            roughness={0.1}
            wireframe={false}
          />
        </mesh>

        {/* Translucent Glass Outer Torus / Ring */}
        <mesh ref={ringRef} rotation={[Math.PI / 4, 0, 0]}>
          <torusGeometry args={[2.0, 0.08, 32, 100]} />
          <meshPhysicalMaterial
            color="#C084FC"
            transmission={0.9}
            opacity={1}
            transparent={true}
            roughness={0.1}
            ior={1.5}
            thickness={1.2}
          />
        </mesh>

        {/* Secondary Intersecting Floating Ring */}
        <mesh ref={torusRef} rotation={[Math.PI / 3, Math.PI / 4, 0]}>
          <torusGeometry args={[2.6, 0.04, 16, 80]} />
          <meshStandardMaterial
            color="#F7F4FF"
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>

        {/* Small Accompanying Floating Spheres */}
        <mesh position={[1.8, 1.2, -0.5]}>
          <sphereGeometry args={[0.3, 32, 32]} />
          <meshStandardMaterial color="#C084FC" roughness={0.2} metalness={0.8} />
        </mesh>

        <mesh position={[-1.8, -1.2, 0.5]}>
          <sphereGeometry args={[0.22, 32, 32]} />
          <meshPhysicalMaterial color="#A78BFA" transmission={0.8} roughness={0.1} thickness={0.5} />
        </mesh>

      </Float>

      {/* Soft Contact Shadows below the sculpture */}
      <ContactShadows
        position={[0, -2.8, 0]}
        opacity={0.6}
        scale={10}
        blur={2.5}
        far={4}
      />
    </group>
  );
}

export function HeroScene() {
  return (
    <div className="w-full h-full min-h-[420px] sm:min-h-[500px] relative">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        {/* Ambient & Studio Lighting */}
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} intensity={2.5} color="#F7F4FF" />
        <pointLight position={[-5, -5, -3]} intensity={1.5} color="#A78BFA" />
        <spotLight position={[0, 10, 0]} intensity={1.2} angle={0.6} penumbra={1} color="#C084FC" />

        {/* 3D Scene Sculpture */}
        <AbstractSculpture />

        {/* Environment Reflection Preset */}
        <Environment preset="city" />

        {/* Gentle damping orbit controls */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 2 + 0.2}
          minPolarAngle={Math.PI / 2 - 0.2}
          rotateSpeed={0.5}
          autoRotate
          autoRotateSpeed={0.8}
        />
      </Canvas>
    </div>
  );
}