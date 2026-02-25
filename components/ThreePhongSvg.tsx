import { useMemo } from "react";
import * as THREE from "three";
import { useLoader } from "@react-three/fiber";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";

interface ThreePhongSvgProps {
  url: string;
  position?: [number, number, number];
  scale?: [number, number, number];
  rotation?: [number, number, number];
}

export default function ThreePhongSvg(props: ThreePhongSvgProps) {
  const { paths } = useLoader(SVGLoader, props.url);

  const shapes = useMemo(
    () =>
      paths.flatMap((path) =>
        path.toShapes(true).map((shape) => ({ shape, color: path.color }))
      ),
    [paths]
  );

  return (
    <group rotation={props.rotation} position={props.position} scale={props.scale}>
      {shapes.map(({ shape, color }, i) => (
        <mesh key={i}>
          <meshPhongMaterial
            color={color}
            emissive={color}
            side={THREE.DoubleSide}
            depthWrite={false}
            transparent
          />
          <shapeGeometry args={[shape]} />
        </mesh>
      ))}
    </group>
  );
}
