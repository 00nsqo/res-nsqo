'use client';
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { createNoise3D } from 'simplex-noise';

const noise = createNoise3D();

export default function DeformingSphere() {
  const ref = useRef();
  const originalPositions = useRef();

  const geometry = useMemo(() => {
    const geom = new THREE.SphereGeometry(2, 128, 128);
    originalPositions.current = geom.attributes.position.array.slice();
    return geom;
  }, []);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();
    const positions = ref.current.geometry.attributes.position.array;
    
    for (let i = 0; i < positions.length; i += 3) {
      const p = new THREE.Vector3(positions[i], positions[i+1], positions[i+2]);
      p.normalize();
      const displacement = noise(p.x * 2, p.y * 2, p.z * 2 + time * 0.5) * 0.3;
      p.multiplyScalar(2 + displacement);

      positions[i] = p.x;
      positions[i+1] = p.y;
      positions[i+2] = p.z;
    }

    ref.current.geometry.attributes.position.needsUpdate = true;
    ref.current.rotation.y += delta * 0.1;
    ref.current.rotation.x += delta * 0.1;
  });

  return (
    <points ref={ref}>
      <primitive object={geometry} />
      <pointsMaterial color="#ffffff" size={0.01} />
    </points>
  );
}

