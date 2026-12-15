'use client';

import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { useTheme } from './ThemeProvider';

function Stars(props: Record<string, unknown>) {
    const ref = useRef<THREE.Points>(null);

    const [sphere] = useState(() => {
        const count = 2500;
        const arr = new Float32Array(count * 3);
        for (let i = 0; i < count * 3; i += 3) {
            const r = 1.5 * Math.cbrt(Math.random());
            const theta = Math.random() * 2 * Math.PI;
            const phi = Math.acos(2 * Math.random() - 1);
            arr[i] = r * Math.sin(phi) * Math.cos(theta);
            arr[i + 1] = r * Math.sin(phi) * Math.sin(theta);
            arr[i + 2] = r * Math.cos(phi);
        }
        return arr;
    });

    useFrame((_, delta) => {
        if (ref.current) {
            ref.current.rotation.x -= delta / 14;
            ref.current.rotation.y -= delta / 20;
        }
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
                <PointMaterial
                    transparent
                    color="#ffffff"
                    size={0.002}
                    sizeAttenuation={true}
                    depthWrite={false}
                    opacity={0.75}
                />
            </Points>
        </group>
    );
}

export default function ThreeBackground() {
    const { theme } = useTheme();

    if (theme !== 'dark') return null;

    return (
        <div className="fixed inset-0 w-full h-dvh z-0 pointer-events-none">
            <Canvas camera={{ position: [0, 0, 1] }} dpr={[1, 1.25]} gl={{ powerPreference: 'high-performance', antialias: false }}>
                <Stars />
            </Canvas>
        </div>
    );
}
