'use client';
import { Scroll, ScrollControls, Html } from '@react-three/drei';

export default function ParallaxComponent() {
  return (
<ScrollControls pages={3}>
      <Scroll html>
        <div style={{ width: '100vw', height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', background: '#f0f0f0' }}>
          <h1 style={{ fontSize: '3rem', color: '#333' }}>Scroll Down</h1>
        </div>
        <div style={{ width: '100vw', height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', background: '#e0e0e0' }}>
          <h1 style={{ fontSize: '3rem', color: '#333' }}>Keep Scrolling</h1>
        </div>
        <div style={{ width: '100vw', height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', background: '#d0d0d0' }}>
          <h1 style={{ fontSize: '3rem', color: '#333' }}>Almost there...</h1>
        </div>
      </Scroll>
    </ScrollControls>
  );
}
