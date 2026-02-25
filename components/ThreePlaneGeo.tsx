import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ThreePlaneGeoProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number];
  geometry: [number, number];
  color: string;
  zRotation: number;
}

export default function ThreePlaneGeo(props: ThreePlaneGeoProps) {
  const group = useRef<THREE.Group>(null);

  useFrame(() => {
    if (group.current) {
      group.current.rotation.z += props.zRotation;
    }
  });

  return (
    <group ref={group} rotation={props.rotation} position={props.position}>
      <mesh>
        <planeGeometry args={props.geometry} />
        <meshPhongMaterial color={props.color} />
      </mesh>
    </group>
  );
}
