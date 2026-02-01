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
      >
        <Model />
      </group>
    </Center>
  );
};

const Sneaker = () => {
  return (
    <Canvas camera={{ position: [0, 0, 150], fov: 75 }} className="w-full">
      <ambientLight intensity={0.3} />
      <directionalLight position={[3, 6, 3]} intensity={2} />
      <directionalLight position={[-4, 2, -4]} intensity={0.6} />

      <SneakerModel />
    </Canvas>
  );
};

export default Sneaker;
