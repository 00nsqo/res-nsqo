'use client';
import { Canvas } from '@react-three/fiber';
import ParallaxComponent from '@/components/Parallax';

export default function Home() {
  return (
<Canvas style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}>
      <ParallaxComponent />
    </Canvas>
  );
}
