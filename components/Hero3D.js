"use client";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Sparkles, Float } from "@react-three/drei";
import { useMemo, useRef } from "react";

const starGeo = () => {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.1 : 0.25, a = (i / 10) * Math.PI * 2 + Math.PI / 2; i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
  return new THREE.ExtrudeGeometry(s, { depth: 0.06, bevelEnabled: false });
};
const trophyGeo = () => new THREE.LatheGeometry([[0.001,0],[1,0],[1,.18],[.7,.3],[.55,.55],[.2,.7],[.16,1.3],[.3,1.6],[.65,1.95],[.95,2.6],[1.05,3.3],[.95,3.5],[.6,3.1],[.2,2.7],[.001,2.65]].map(([x, y]) => new THREE.Vector2(x, y)), 64);
const silver = { color: "#DCE6FF", metalness: 0.85, roughness: 0.22, emissive: "#1B3CB4", emissiveIntensity: 0.35 };

function Scene() {
  const rig = useRef(), trophy = useRef(), ring = useRef(), ball = useRef();
  const { viewport } = useThree();
  const stars = useMemo(starGeo, []), cup = useMemo(trophyGeo, []);
  useFrame(({ pointer, clock }, dt) => {
    trophy.current.rotation.y += dt * 0.5;
    ring.current.rotation.z += dt * 0.3;
    ball.current.rotation.y += dt;
    ball.current.position.y = -0.6 + Math.sin(clock.elapsedTime * 1.6) * 0.15;
    rig.current.rotation.y += (pointer.x * 0.35 - rig.current.rotation.y) * 0.05;
    rig.current.rotation.x += (-pointer.y * 0.2 - rig.current.rotation.x) * 0.05;
  });
  const wide = viewport.width > 7;
  return (
    <group ref={rig} position={[wide ? viewport.width * 0.2 : 0, wide ? -0.2 : 1.3, 0]} scale={wide ? 1 : 0.7}>
      <group ref={trophy} position={[0, -1.8, 0]} scale={0.9}>
        <mesh geometry={cup}><meshStandardMaterial {...silver} /></mesh>
        {[1, -1].map((s) => <mesh key={s} position={[s * 1.15, 2.7, 0]} rotation={[0, 0, s * 0.4]}><torusGeometry args={[0.55, 0.12, 16, 40, Math.PI * 1.3]} /><meshStandardMaterial {...silver} /></mesh>)}
        <mesh position={[0, 3.55, 0]}><sphereGeometry args={[0.12, 16, 16]} /><meshStandardMaterial color="#4FD1FF" emissive="#4FD1FF" emissiveIntensity={2} /></mesh>
      </group>
      <group ref={ring} rotation={[1.25, 0.2, 0]}>
        {Array.from({ length: 12 }).map((_, i) => { const a = (i / 12) * Math.PI * 2; return (
          <mesh key={i} geometry={stars} position={[Math.cos(a) * 3, Math.sin(a) * 3, 0]} rotation={[0, 0, a - Math.PI / 2]}>
            <meshStandardMaterial color="#F5F8FF" emissive="#4FD1FF" emissiveIntensity={1} />
          </mesh>); })}
      </group>
      <Float speed={2} floatIntensity={1.2}>
        <mesh ref={ball} position={[2.1, -0.6, 1]}><icosahedronGeometry args={[0.55, 1]} /><meshStandardMaterial color="#F5F8FF" flatShading /></mesh>
      </Float>
      <Sparkles count={80} scale={[9, 7, 4]} size={3} speed={0.4} color="#9FE3FF" />
    </group>
  );
}

export default function Hero3D() {
  return (
    <Canvas camera={{ position: [0, 0.5, 8], fov: 45 }} dpr={[1, 2]}>
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 6, 5]} intensity={3} />
      <pointLight position={[-5, 1, 3]} intensity={60} color="#4FD1FF" />
      <pointLight position={[5, -2, 2]} intensity={40} color="#7A8CFF" />
      <Scene />
    </Canvas>
  );
}
