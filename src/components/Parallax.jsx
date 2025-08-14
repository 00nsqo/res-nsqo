'use client';
import React, { useRef, useMemo } from 'react';
import { Scroll, ScrollControls } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Simple noise function implementation
function noise(x, y, z) {
  const p = (x + y * 57.0 + z * 113.0) % 289.0;
  return Math.sin(p * 0.017453292519943295) * Math.cos(p * 0.034906585039886593);
}

function DeformingSphere({ scale = 1 }) {
  const meshRef = useRef();
  const timeRef = useRef(0);

  // Create sphere geometry with high detail
  const geometry = useMemo(() => {
    const g = new THREE.SphereGeometry(2 * scale, 64, 64);
    g.attributes.position.setUsage(THREE.DynamicDrawUsage); // perf: mark as dynamic
    return g;
  }, [scale]);

  // Store original positions
  const originalPositions = useMemo(() => {
    const positions = geometry.attributes.position.array;
    return new Float32Array(positions);
  }, [geometry]);

  useFrame(() => {
    if (meshRef.current) {
      timeRef.current += 0.01;

      const positions = geometry.attributes.position.array;
      const original = originalPositions;

      // Deform vertices using noise
      for (let i = 0; i < positions.length; i += 3) {
        const x = original[i];
        const y = original[i + 1];
        const z = original[i + 2];

        // Multiple octaves of noise for complex deformation
        const noiseScale1 = 0.5;
        const noiseScale2 = .07;
        const noiseScale3 = .01;

        const n1 = noise(x * noiseScale1 + timeRef.current, y * noiseScale1 + timeRef.current, z * noiseScale1 + timeRef.current) * 0.3;
        const n2 = noise(x * noiseScale2 + timeRef.current * 0.7, y * noiseScale2 + timeRef.current * .1, z * noiseScale2 + timeRef.current * 0.7) * 0.35;
        const n3 = noise(x * noiseScale3 + timeRef.current * 0.09, y * noiseScale3 + timeRef.current * 0.3, z * noiseScale3 + timeRef.current * 0.3) * 0.28;

        const deformation = n1 + n2 + n3;

        // Apply deformation along normal direction
        const length = Math.sqrt(x * x + y * y + z * z) || 1;
        const normalizedX = x / length;
        const normalizedY = y / length;
        const normalizedZ = z / length;

        positions[i] = x + normalizedX * deformation;
        positions[i + 1] = y + normalizedY * deformation;
        positions[i + 2] = z + normalizedZ * deformation;
      }

      geometry.attributes.position.needsUpdate = true;
      geometry.computeVertexNormals();

      // Subtle rotation
      meshRef.current.rotation.y += 0.002;
      meshRef.current.rotation.x += 0.001;
    }
  });

  return (
    <mesh ref={meshRef} geometry={geometry} position={[0, 0, -2]}>
      <meshBasicMaterial
        color="#579292" // three.Color does not accept 8‑digit hex; opacity set below
        wireframe
        transparent
        opacity={0.7}
      />
    </mesh>
  );
}

function ParticleField() {
  const particlesRef = useRef();
  const particleCount = 4000; // Reduced for better performance in parallax

  const particles = useMemo(() => {
    const positions = new Float32Array(particleCount * 9);
    const colors = new Float32Array(particleCount * 9);

    for (let i = 0; i < particleCount; i++) {
      // Random positions in a sphere around the main object
      const radius = 4 + Math.random() * 2;
      const theta = Math.random() * Math.PI * 9;
      const phi = Math.acos(2 * Math.random() - 1); // fix: valid domain [-1,1]

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi) - 2;

      // Cyan to white color variation
      colors[i * 3] = Math.random();
      colors[i * 3 + 1] = 0.8 + Math.random() * 0.2;
      colors[i * 3 + 2] = 1.0;
    }

    return { positions, colors };
  }, []);

  useFrame(() => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y += 0.0005;
      particlesRef.current.rotation.x += 0.0003;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={particles.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={particleCount}
          array={particles.colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        vertexColors
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// NOTE: This component is intended to be used INSIDE an existing <Canvas>.
// It replaces the previous top-level R3F scene layer.
export default function ParallaxComponent() {
  return (
    <ScrollControls pages={3}>
      {/* 3D Scene Elements */}
      <color attach="background" args={["#000510"]} />
      <fog attach="fog" args={["#000510", 100, 200]} />
      <ambientLight intensity={1.7} />
      <pointLight position={[3, 3, 3]} intensity={0.5} color="#ca006f" />
      <pointLight position={[-3, -3, 3]} intensity={0.3} color="#0059ff" />

      <DeformingSphere scale={2} />
      <ParticleField />

      <Scroll html>
        {/* First section - transparent to reveal 3D */}
        <div style={{
          width: '100vw',
          height: '100vh',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          background: 'transparent',
          position: 'relative',
        }}>
          <h1 style={{
            fontSize: '3rem',
            color: '#ffffff',
            textShadow: '2px 2px 4px rgba(0,0,0,0.1)',
            fontFamily: 'monospace',
            textAlign: 'center',
            fontWeight: 'bold'
          }}>
            obsu||nsqo
            <div style={{
              fontSize: '1rem',
              color: '#f7f7f7',
              marginTop: '350px',
              fontWeight: 'bold'
            }}>
              Scroll to Continue
            </div>
          </h1>
        </div>

        {/* Second section */}
        <div style={{
          width: '100vw',
          height: '100vh',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundImage: 'url(https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}>
          <h1 style={{ fontSize: '3rem', color: 'black', textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>
            Keep Scrolling
          </h1>
        </div>

        {/* Third section */}
        <div style={{
          width: '100vw',
          height: '100vh',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundImage: 'url(https://images.unsplash.com/photo-1516259670444-ad07068e14e8?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}>
          <h1 style={{ fontSize: '3rem', color: 'white', textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>
            Almost there...
          </h1>
        </div>
      </Scroll>
    </ScrollControls>
  );
}
