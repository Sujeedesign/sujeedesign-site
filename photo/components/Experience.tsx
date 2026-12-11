"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

type SceneProps = {
  progress: React.MutableRefObject<number>;
  onIndex: (index: number) => void;
  onReady: () => void;
  portrait: boolean;
};

const COUNT = 6;
const GAP = 5.4;
const DIST = 8;

/**
 * Traversée : chaque tirage occupe un plan à une profondeur fixe.
 * Le scroll déplace la caméra ; l'image courante remplit le cadre, la suivante
 * arrive du fond et l'image quittée passe derrière.
 */
function Planes({ progress, onIndex, onReady, portrait }: SceneProps) {
  const paths = useMemo(() => {
    const base = portrait ? "portrait-" : "cov";
    return Array.from({ length: COUNT }, (_, i) =>
      portrait ? `/photos/${base}${i + 1}.jpg` : `/photos/${base}${i + 1}.jpg`,
    );
  }, [portrait]);

  const ratio = portrait ? 9 / 16 : 16 / 9;
  const [textures, setTextures] = useState<THREE.Texture[]>([]);
  const meshes = useRef<Array<THREE.Mesh | null>>([]);
  const { gl } = useThree();

  useEffect(() => {
    let cancelled = false;
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");
    const loaded: THREE.Texture[] = [];
    let done = 0;

    paths.forEach((path, i) => {
      loader.load(
        path,
        (tex) => {
          if (cancelled) return;
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
          tex.minFilter = THREE.LinearFilter;
          tex.generateMipmaps = false;
          loaded[i] = tex;
          done += 1;
          if (done === paths.length) {
            setTextures(loaded);
            onReady();
          }
        },
        undefined,
        () => {
          done += 1;
          if (done === paths.length && !cancelled) {
            setTextures(loaded.filter(Boolean));
            onReady();
          }
        },
      );
    });

    return () => {
      cancelled = true;
      loaded.forEach((t) => t?.dispose());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paths, gl]);

  const lastIndex = useRef(-1);

  useFrame((state) => {
    const camera = state.camera as THREE.PerspectiveCamera;
    const aspect = state.viewport.aspect;
    const t = state.clock.elapsedTime;
    const p = progress.current * (COUNT - 1);

    // Couverture plein cadre : on prend la contrainte la plus forte.
    const hh = Math.tan((camera.fov * Math.PI) / 360);
    const coverH = 2 * hh * DIST * 1.06; // hauteur visible à la distance de repos
    const coverW = coverH * aspect;
    const scale = Math.max(coverH, coverW / ratio) * (1.015 + Math.sin(t * 0.22) * 0.008);

    const px = state.pointer.x * 0.06;
    const py = state.pointer.y * 0.04;

    meshes.current.forEach((mesh, i) => {
      if (!mesh) return;
      const offset = p - i;
      mesh.position.z = -offset * GAP - DIST;
      mesh.position.x = px * (1 + Math.abs(offset) * 0.2);
      mesh.position.y = py * (1 + Math.abs(offset) * 0.2);
      mesh.rotation.z = offset * 0.012;
      mesh.scale.setScalar(scale);

      const w = Math.max(0, 1 - Math.abs(offset) / 1.15);
      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = w * w * Math.min(1, t * 0.9 + 0.15);
      mesh.visible = w > 0.004;

      if (i === 0) {
        (window as any).__dbg = {
          scale: +scale.toFixed(3),
          opacity: +mat.opacity.toFixed(3),
          z: +mesh.position.z.toFixed(2),
          hasMap: !!mat.map,
          w: +w.toFixed(2),
        };
      }
    });

    const index = Math.min(COUNT - 1, Math.max(0, Math.round(p)));
    if (index !== lastIndex.current) {
      lastIndex.current = index;
      onIndex(index);
    }
  });

  return (
    <group>
      {Array.from({ length: COUNT }, (_, i) => (
        <mesh key={i} ref={(node) => { meshes.current[i] = node; }} renderOrder={i}>
          <planeGeometry args={[ratio, 1]} />
          <meshBasicMaterial
            map={textures[i] ?? null}
            transparent
            opacity={0}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function Experience(props: SceneProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      camera={{ fov: 50, position: [0, 0, 0], near: 0.1, far: 80 }}
      style={{ position: "fixed", inset: 0, zIndex: 1 }}
      onCreated={({ gl, scene }) => {
        gl.setClearColor(new THREE.Color("#08080a"), 1);
        scene.fog = new THREE.Fog("#08080a", 10, 26);
      }}
    >
      <Planes {...props} />
    </Canvas>
  );
}
