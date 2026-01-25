import { Canvas, useFrame } from "@react-three/fiber";
import { Center } from "@react-three/drei";
import { Model } from "../models/Sneaker";
import { useRef } from "react";

const SneakerModel = () => {
  const ref = useRef();

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.2;
  });

  return (
    <Center>
      <group
        ref={ref}
        scale={0.6}
        position={[0, 20, 0]}
        rotation={[-Math.PI, Math.PI / 2, 0]}
        castShadow
      >
        <Model />
      </group>
    </Center>
  );
};

const Sneaker = () => {
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 150], fov: 75 }}
      className="w-full h-full bg-transparent"
    >
      {/* Lumière studio */}
      <ambientLight intensity={0.3} />

      <directionalLight
        position={[3, 6, 3]}
        intensity={2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />

      <directionalLight position={[-4, 2, -4]} intensity={0.6} />

      {/* Modèle */}
      <SneakerModel />

      {/* Sol (ombre) */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.6, 0]}
        receiveShadow
      >
        <planeGeometry args={[10, 10]} />
        <shadowMaterial opacity={0.35} />
      </mesh>
    </Canvas>
  );
};

export default Sneaker;
