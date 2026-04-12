import { Float, Stars } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';

// Floating organic shapes component
function FloatingShape({ position, scale, color, speed }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * speed) * 0.2;
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * speed * 0.7) * 0.3;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed * 0.5) * 0.5;
    }
  });

  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial
          color={color}
          transparent
          opacity={0.6}
          roughness={0.4}
          metalness={0.1}
        />
      </mesh>
    </Float>
  );
}

// Main 3D background component
function Scene() {
  return (
    <>
      {/* Ambient lighting */}
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={0.8} />
      <pointLight position={[-10, -10, -10]} intensity={0.3} color="#4a90e2" />

      {/* Stars background */}
      <Stars
        radius={100}
        depth={50}
        count={1000}
        factor={4}
        saturation={0}
        fade
        speed={0.5}
      />

      {/* Floating organic shapes */}
      <FloatingShape
        position={[-3, 2, -5]}
        scale={[0.8, 1.2, 0.8]}
        color="#8fbc8f"
        speed={0.8}
      />
      <FloatingShape
        position={[4, -1, -6]}
        scale={[1.5, 0.8, 1.5]}
        color="#98fb98"
        speed={0.6}
      />
      <FloatingShape
        position={[-2, -3, -4]}
        scale={[0.6, 0.6, 0.6]}
        color="#90ee90"
        speed={1.0}
      />
      <FloatingShape
        position={[3, 3, -7]}
        scale={[1.0, 1.0, 1.0]}
        color="#32cd32"
        speed={0.4}
      />
      <FloatingShape
        position={[0, 0, -8]}
        scale={[2.0, 0.5, 2.0]}
        color="#228b22"
        speed={0.3}
      />

      {/* Subtle fog effect */}
      <fog attach="fog" args={['#f0f8f0', 10, 50]} />
    </>
  );
}

// Main 3D Background component
export default function ThreeDBackground() {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: -1,
      pointerEvents: 'none'
    }}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: 'transparent' }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}