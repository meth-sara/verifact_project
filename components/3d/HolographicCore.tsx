
import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float, MeshWobbleMaterial } from '@react-three/drei';
import * as THREE from 'three';

const HolographicCore: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
      meshRef.current.rotation.x += 0.002;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y -= 0.003;
    }
  });

  return (
    <group>
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        {/* Core Glow */}
        <Sphere args={[1, 64, 64]} ref={meshRef}>
          <MeshDistortMaterial
            color="#06b6d4"
            speed={3}
            distort={0.4}
            transparent
            opacity={0.6}
            emissive="#06b6d4"
            emissiveIntensity={2}
          />
        </Sphere>
        
        {/* Outer Wireframe */}
        <Sphere args={[1.5, 32, 32]} ref={wireRef}>
          <meshStandardMaterial
            color="#8b5cf6"
            wireframe
            transparent
            opacity={0.3}
            emissive="#8b5cf6"
            emissiveIntensity={1}
          />
        </Sphere>

        <pointLight position={[0, 0, 2]} intensity={5} color="#06b6d4" />
      </Float>
    </group>
  );
};

export default HolographicCore;
