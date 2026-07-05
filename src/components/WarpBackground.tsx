"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const FIELD_RADIUS = 55;
const DEPTH = 60;
const SPEED = 22;

type Palette = { near: string; far: string; dust: string; opacity: number };

const DARK_PALETTE: Palette = { near: "#ffffff", far: "#000000", dust: "#ff3b3b", opacity: 0.8 };
const LIGHT_PALETTE: Palette = { near: "#c41e2f", far: "#f7f5f0", dust: "#ff5252", opacity: 0.35 };

function Streaks({ count, palette }: { count: number; palette: Palette }) {
  const lineRef = useRef<THREE.LineSegments>(null);

  const stars = useMemo(() => {
    const x = new Float32Array(count);
    const y = new Float32Array(count);
    const z = new Float32Array(count);
    const len = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      x[i] = (Math.random() * 2 - 1) * FIELD_RADIUS;
      y[i] = (Math.random() * 2 - 1) * FIELD_RADIUS;
      z[i] = -Math.random() * DEPTH;
      len[i] = 0.5 + Math.random() * 2.4;
    }
    return { x, y, z, len };
  }, [count]);

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 2 * 3);
    const colors = new Float32Array(count * 2 * 3);
    return { positions, colors };
  }, [count]);

  useEffect(() => {
    const near = new THREE.Color(palette.near);
    const far = new THREE.Color(palette.far);
    for (let i = 0; i < count; i++) {
      const ci = i * 6;
      colors[ci] = near.r; colors[ci + 1] = near.g; colors[ci + 2] = near.b;
      colors[ci + 3] = far.r; colors[ci + 4] = far.g; colors[ci + 5] = far.b;
    }
    const attr = lineRef.current?.geometry.attributes.color;
    if (attr) attr.needsUpdate = true;
  }, [palette, colors, count]);

  useFrame((_, delta) => {
    const { x, y, z, len } = stars;
    const d = Math.min(delta, 0.05);
    for (let i = 0; i < count; i++) {
      z[i] += d * SPEED * (0.4 + len[i] * 0.35);
      if (z[i] > 2) {
        x[i] = (Math.random() * 2 - 1) * FIELD_RADIUS;
        y[i] = (Math.random() * 2 - 1) * FIELD_RADIUS;
        z[i] = -DEPTH;
        len[i] = 0.5 + Math.random() * 2.4;
      }
      const pi = i * 6;
      positions[pi] = x[i]; positions[pi + 1] = y[i]; positions[pi + 2] = z[i];
      positions[pi + 3] = x[i]; positions[pi + 4] = y[i]; positions[pi + 5] = z[i] - len[i];
    }
    const attr = lineRef.current?.geometry.attributes.position;
    if (attr) attr.needsUpdate = true;
  });

  return (
    <lineSegments ref={lineRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <lineBasicMaterial
        vertexColors
        transparent
        opacity={palette.opacity}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </lineSegments>
  );
}

function Dust({ count, color }: { count: number; color: string }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() * 2 - 1) * FIELD_RADIUS;
      arr[i * 3 + 1] = (Math.random() * 2 - 1) * FIELD_RADIUS;
      arr[i * 3 + 2] = -Math.random() * DEPTH;
    }
    return arr;
  }, [count]);
  useFrame((_, d) => {
    if (ref.current) ref.current.rotation.z += d * 0.006;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={color} size={0.09} transparent opacity={0.5} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function useThemePalette(): Palette {
  const [palette, setPalette] = useState<Palette>(DARK_PALETTE);
  useEffect(() => {
    const read = () => {
      const t = document.documentElement.getAttribute("data-theme");
      setPalette(t === "light" ? LIGHT_PALETTE : DARK_PALETTE);
    };
    read();
    const obs = new MutationObserver(read);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => obs.disconnect();
  }, []);
  return palette;
}

export default function WarpBackground() {
  const palette = useThemePalette();
  const [reduced, setReduced] = useState(false);
  const [count, setCount] = useState(900);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setCount(window.innerWidth < 720 ? 420 : 900);
  }, []);

  if (reduced) return null;

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: -2, pointerEvents: "none" }}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 1], fov: 70 }}
        gl={{ antialias: false, alpha: true }}
        style={{ width: "100%", height: "100%" }}
      >
        <Streaks count={count} palette={palette} />
        <Dust count={200} color={palette.dust} />
      </Canvas>
    </div>
  );
}
