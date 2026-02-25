import { Suspense } from "react";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Model from "./Model";
import Lights from "./Light";
import ThreeBasicSvg from "./ThreeBasicSvg";
import ThreePhongSvg from "./ThreePhongSvg";
import ThreePlaneGeo from "./ThreePlaneGeo";
import ThreeInteractiveSvg from "./ThreeInteractiveSvg";

const deg = THREE.MathUtils.degToRad;

function Scene() {
  return (
    <>
      <ThreePlaneGeo
        rotation={[deg(270), deg(45), deg(0)]}
        position={[0, -4, 0]}
        scale={[2, 2, 2]}
        geometry={[10, 10]}
        color="yellow"
        zRotation={-0.001}
      />
      <ThreeBasicSvg
        url="./hero.svg"
        position={[-2.5, 3, 3]}
        scale={[0.045, 0.045, 0.045]}
        rotation={[deg(90), deg(0), deg(315)]}
      />
      <ThreePhongSvg
        url="./wing.svg"
        position={[-0.1, -1.3, 4.1]}
        scale={[0.015, 0.015, 0.015]}
        rotation={[deg(90), deg(25), deg(280)]}
      />
      <ThreePhongSvg
        url="./wing.svg"
        position={[3, -2.1, -0.2]}
        scale={[0.015, 0.015, 0.015]}
        rotation={[deg(60), deg(180), deg(30)]}
      />
      <ThreeInteractiveSvg
        url="./order.svg"
        linkUrl="./order"
        position={[1.3, 3, 2.9]}
        scale={[0.025, 0.025, 0.025]}
        hoverColor="purple"
        rotation={[deg(90), deg(0), deg(315)]}
      />
    </>
  );
}

export default function Hero() {
  return (
    <div className="container">
      <Canvas
        className="hero-canvas"
        style={{ width: "100vw", height: "100vh" }}
        camera={{ fov: 75, position: [1, 8, 1] }}
        onCreated={(state) => state.gl.setClearColor("#00cbff")}
      >
        <OrbitControls />
        <Lights />
        <Model
          url="./objects/donut.glb"
          primitiveName="Object_0"
          yRotation={0.01}
          position={[-2, 0, -2]}
        />
        <Model
          url="./objects/donut_box.glb"
          primitiveName="Object_1"
          scale={0.4}
          rotation={[deg(40), deg(130), deg(270)]}
          position={[2.5, 0, 2.5]}
        />
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
