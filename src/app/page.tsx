'use client';
import { Canvas } from '@react-three/fiber';
import ParallaxComponent from '@/components/Parallax';

export default function Home() {
  return (
    <Canvas>
      <ParallaxComponent />
    </Canvas>
  );
}
