import { useEffect, useState, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Html } from "@react-three/drei";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

interface ModelProps {
  url: string;
  primitiveName: string;
  yRotation?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number | [number, number, number];
}

export default function Model(props: ModelProps) {
  const group = useRef<THREE.Group>(null);
  const [model, setModel] = useState<THREE.Object3D | null>(null);
  const [mixer] = useState(() => new THREE.AnimationMixer(new THREE.Object3D()));

  useEffect(() => {
    const loader = new GLTFLoader();
    loader.load(props.url, async (gltf) => {
      const nodes = await gltf.parser.getDependencies("node");
      if (nodes.length > 0) {
        setModel(nodes[0] as THREE.Object3D);
      }
    });
  }, [props.url]);

  useFrame((_, delta) => {
    mixer.update(delta);
    if (props.yRotation && group.current) {
      group.current.rotation.y += props.yRotation;
    }
  });

  return (
    <>
      {model ? (
        <group
          ref={group}
          position={props.position}
          rotation={props.rotation}
          scale={props.scale}
          dispose={null}
        >
          <primitive name={props.primitiveName} object={model} />
        </group>
      ) : (
        <Html>Loading...</Html>
      )}
    </>
  );
}
