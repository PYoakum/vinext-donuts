import { useMemo } from "react";
import * as THREE from "three";
import { useLoader } from "@react-three/fiber";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";

const deg = THREE.MathUtils.degToRad;

export default function PeteLogo() {
  const { paths } = useLoader(SVGLoader, "./hero.svg");

  const shapes = useMemo(
    () =>
      paths.flatMap((path) =>
        path.toShapes(true).map((shape) => ({ shape, color: path.color }))
      ),
    [paths]
  );

  return (
    <group
      rotation={[deg(90), deg(0), deg(315)]}
      position={[-2.5, 3, 3]}
      scale={[0.045, 0.045, 0.045]}
    >
      {shapes.map(({ shape, color }, i) => (
        <mesh key={i}>
          <meshBasicMaterial
            color={color}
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
