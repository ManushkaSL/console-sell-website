import React, { useRef, Suspense, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, ContactShadows, Html, Center } from '@react-three/drei';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { ControllerColor } from '../types';

const modelGltf = new URL('../assets/sony_ps5_dualsense_controller/scene.gltf', import.meta.url).href;

interface SceneProps {
  color: ControllerColor;
  scrollValue: number;
}

const ControllerModel: React.FC<{ scrollValue: number; color: ControllerColor }> = ({ scrollValue, color }) => {
  const { scene } = useGLTF(modelGltf, true);
  const groupRef = useRef<THREE.Group>(null);
  const targetRotation = useRef({ x: 0.2, y: Math.PI, z: 0 });
  const [scale, setScale] = useState(100);

  // Responsive scale based on screen size
  useEffect(() => {
    const updateScale = () => {
      const width = window.innerWidth;

      if (width < 640) {
        // Mobile (sm)
        setScale(50);
      } else if (width < 768) {
        // Tablet (md)
        setScale(70);
      } else if (width < 1024) {
        // Small desktop (lg)
        setScale(85);
      } else {
        // Large desktop
        setScale(100);
      }
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  useEffect(() => {
    if (!scene) return;

    // Set scale dynamically
    scene.scale.set(scale, scale, scale);

    // Premium material tweaks
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        if (mesh.material) {
          const mat = mesh.material as THREE.MeshStandardMaterial;
          if (mat.name.includes('Back_Baseq') || mat.name.includes('Front_Base')) {
            mat.roughness = 0.15;
            mat.metalness = 0.2;
          }
        }
      }
    });
  }, [scene, scale]);

  // Update target rotation based on scroll
  useEffect(() => {
    targetRotation.current = {
      x: 0.2 + scrollValue * 0.0005,
      y: Math.PI + scrollValue * 0.002,
      z: scrollValue * 0.0002
    };
  }, [scrollValue]);

  // Smooth interpolation on every frame
  useFrame(() => {
    if (groupRef.current) {
      // Lerp factor: 0.1 = smooth, 0.5 = faster response
      const lerpFactor = 0.08;

      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotation.current.x,
        lerpFactor
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotation.current.y,
        lerpFactor
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        targetRotation.current.z,
        lerpFactor
      );
    }
  });

  return (
    <group ref={groupRef}>
      <Center>
        <primitive object={scene} />
      </Center>
    </group>
  );
};

const Scene: React.FC<SceneProps> = ({ color, scrollValue }) => {
  const [cameraPosition, setCameraPosition] = useState<[number, number, number]>([0, 4, 1]);
  const [fov, setFov] = useState(40);

  // Adjust camera position and FOV for different screen sizes
  useEffect(() => {
    const updateCamera = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;

      if (width < 640) {
        // Mobile - adjust both position and FOV
        setCameraPosition([0, 2, 3]);
        setFov(50);
      } else if (width < 768) {
        // Tablet
        setCameraPosition([0, 3, 2]);
        setFov(45);
      } else if (width < 1024) {
        // Small desktop
        setCameraPosition([0, 3.5, 1.5]);
        setFov(42);
      } else {
        // Desktop
        setCameraPosition([0, 4, 1]);
        setFov(40);
      }
    };

    updateCamera();
    window.addEventListener('resize', updateCamera);
    return () => window.removeEventListener('resize', updateCamera);
  }, []);

  return (
    <div className="w-full h-full relative">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: cameraPosition, fov: fov }}
        gl={{ alpha: true, antialias: true }}
      >
        {/* Lights */}
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#3b82f6" />
        <pointLight position={[0, 5, 0]} intensity={0.5} color="white" />

        <Suspense fallback={
          <Html center>
            <div className="flex flex-col items-center gap-4">
              <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-white font-black uppercase tracking-widest text-[10px] opacity-50">Initializing DualSense...</p>
            </div>
          </Html>
        }>
          <ControllerModel scrollValue={scrollValue} color={color} />

          {/* Shadows & Environment */}
          <ContactShadows position={[0, -2, 0]} opacity={0.4} scale={10} blur={2.5} far={4} />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default Scene;