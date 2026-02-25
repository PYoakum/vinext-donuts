import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useLoader } from "@react-three/fiber";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import Router from "next/router";

interface ThreeInteractiveSvgProps {
  url: string;
  linkUrl: string;
  position?: [number, number, number];
  scale?: [number, number, number];
  rotation?: [number, number, number];
  hoverColor?: string;
}

export default function ThreeInteractiveSvg(props: ThreeInteractiveSvgProps) {
  const ref = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  const handleClick = () => {
    Router.push({ pathname: props.linkUrl });
  };

  const { paths } = useLoader(SVGLoader, props.url);

  const shapes = useMemo(
    () =>
      paths.flatMap((path) =>
        path.toShapes(true).map((shape) => ({ shape, color: path.color }))
      ),
    [paths]
  );

  return (
    <group
      ref={ref}
      rotation={props.rotation}
      position={props.position}
      scale={props.scale}
    >
      {shapes.map(({ shape, color }, i) => (
        <mesh
          key={i}
          onClick={() => handleClick()}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        >
          <meshBasicMaterial
            color={hovered ? "#ff00b1" : color}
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
