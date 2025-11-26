"use client";

import { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere, useTexture, Stars } from "@react-three/drei";
import * as THREE from "three";

function Earth() {
  const earthRef = useRef<THREE.Mesh>(null);
  
  // Using a brighter, higher quality Earth texture
  // Using a reliable CDN texture that's brighter
  const earthTexture = useTexture({
    map: "https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_atmos_2048.jpg",
  });

  // Configure texture for better quality
  if (earthTexture.map) {
    earthTexture.map.anisotropy = 16;
    earthTexture.map.minFilter = THREE.LinearMipmapLinearFilter;
    earthTexture.map.magFilter = THREE.LinearFilter;
    earthTexture.map.colorSpace = THREE.SRGBColorSpace;
  }

  // Slow rotation animation
  useFrame(({ clock }) => {
    if (earthRef.current) {
      earthRef.current.rotation.y = clock.getElapsedTime() * 0.1;
    }
  });

  return (
    <>
      <Sphere ref={earthRef} args={[1, 128, 128]}>
        <meshStandardMaterial
          map={earthTexture.map}
          roughness={0.4}
          metalness={0.05}
          // Add emissive glow to brighten the texture significantly
          emissive="#334455"
          emissiveIntensity={0.5}
          // Brighten the base color
          color="#dddddd"
        />
      </Sphere>
      
      {/* Atmosphere glow effect */}
      <Sphere args={[1.02, 64, 64]}>
        <meshStandardMaterial
          color="#4a90e2"
          transparent
          opacity={0.2}
          side={THREE.BackSide}
        />
      </Sphere>
      
      {/* Additional outer glow */}
      <Sphere args={[1.05, 64, 64]}>
        <meshStandardMaterial
          color="#87ceeb"
          transparent
          opacity={0.1}
          side={THREE.BackSide}
        />
      </Sphere>
    </>
  );
}

export function Globe() {
  return (
    <div className="w-full h-full bg-black">
      <Canvas
        camera={{ position: [0, 0, 3], fov: 50 }}
        gl={{ 
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2
        }}
      >
        {/* Dark background color */}
        <color attach="background" args={["#000011"]} />
        
        {/* Stars background - rendered first so they appear behind everything */}
        <Stars 
          radius={300} 
          depth={50} 
          count={5000} 
          factor={4} 
          fade 
          speed={0.5}
        />
        
        {/* Ambient light for overall illumination - increased for brightness */}
        <ambientLight intensity={0.8} />
        
        {/* Directional light simulating sunlight - increased intensity */}
        <directionalLight position={[5, 3, 5]} intensity={1.5} />
        
        {/* Additional directional light from opposite side for better illumination */}
        <directionalLight position={[-3, 2, -3]} intensity={0.6} />
        
        {/* Point light for additional depth */}
        <pointLight position={[-5, -3, -5]} intensity={0.8} />
        
        {/* Earth component with Suspense for texture loading */}
        <Suspense fallback={null}>
          <Earth />
        </Suspense>
        
        {/* Orbit controls for user interaction */}
        <OrbitControls
          enableZoom={true}
          enablePan={false}
          enableRotate={true}
          minDistance={2}
          maxDistance={5}
          autoRotate={false}
        />
      </Canvas>
    </div>
  );
}

