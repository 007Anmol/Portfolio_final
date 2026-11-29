"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";

function Rig() {
  useFrame(({ camera }) => {
    const p = window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight);
    camera.rotation.y += (p * 1.4 - camera.rotation.y) * 0.06;
    camera.rotation.x += (p * 0.5 - camera.rotation.x) * 0.06;
  });
  return null;
}

export default function Stars3D() {
  return (
    <div className="bg3d" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 1], fov: 60 }} dpr={[1, 1.5]}>
        <Rig />
        <Stars radius={60} depth={60} count={2800} factor={5} fade speed={1.2} />
      </Canvas>
    </div>
  );
}
