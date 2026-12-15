'use client';

import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Box } from '@react-three/drei';
import * as THREE from 'three';

function NinjaBot() {
    const groupRef = useRef<THREE.Group>(null);
    const [hovered, setHover] = useState(false);

    useFrame((state) => {
        if (groupRef.current) {
            const targetY = (state.pointer.x * Math.PI) / 6;
            const targetX = -(state.pointer.y * Math.PI) / 6;

            groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.08);
            groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.08);
        }
    });

    return (
        <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.45}>
            <group ref={groupRef} scale={1.35}>
                {/* Head (Space Titanium Finish) */}
                <Box
                    args={[1, 1, 1]}
                    onPointerOver={() => setHover(true)}
                    onPointerOut={() => setHover(false)}
                    onClick={() => setHover((prev) => !prev)}
                >
                    <meshStandardMaterial color="#1f1f24" roughness={0.25} metalness={0.85} />
                </Box>

                {/* Headband */}
                <group position={[0, 0.35, 0]}>
                    <Box args={[1.05, 0.14, 1.05]}>
                        <meshStandardMaterial color="#0071e3" roughness={0.3} metalness={0.4} />
                    </Box>
                    <group position={[0.6, 0.1, -0.4]} rotation={[0, 0.5, -0.3]}>
                        <Box args={[0.5, 0.14, 0.05]} position={[0.25, 0, 0]}>
                            <meshStandardMaterial color="#0071e3" roughness={0.3} metalness={0.4} />
                        </Box>
                    </group>
                    <group position={[0.6, -0.1, -0.4]} rotation={[0, 0.2, 0.5]}>
                        <Box args={[0.4, 0.14, 0.05]} position={[0.2, 0, 0]}>
                            <meshStandardMaterial color="#0071e3" roughness={0.3} metalness={0.4} />
                        </Box>
                    </group>
                </group>

                {/* Visor Eyes */}
                <group position={[0, 0.1, 0.51]}>
                    <Box args={[0.7, 0.14, 0.05]}>
                        <meshStandardMaterial
                            color={hovered ? '#2997ff' : '#f5f5f7'}
                            emissive={hovered ? '#2997ff' : '#ffffff'}
                            emissiveIntensity={hovered ? 2.2 : 1.2}
                            toneMapped={false}
                        />
                    </Box>
                </group>

                {/* Body */}
                <group position={[0, -0.85, 0]}>
                    <Box args={[1.2, 0.7, 0.8]}>
                        <meshStandardMaterial color="#27272a" roughness={0.3} metalness={0.75} />
                    </Box>
                    <group position={[0, 0, 0.41]}>
                        <Box args={[0.09, 0.28, 0.05]} position={[-0.2, 0, 0]} rotation={[0, 0, 0.2]}>
                            <meshStandardMaterial color="#2997ff" emissive="#0071e3" emissiveIntensity={1.2} />
                        </Box>
                        <Box args={[0.09, 0.28, 0.05]} position={[0.2, 0, 0]} rotation={[0, 0, -0.2]}>
                            <meshStandardMaterial color="#2997ff" emissive="#0071e3" emissiveIntensity={1.2} />
                        </Box>
                    </group>
                </group>

                {/* Floating Arms */}
                <group position={[-0.8, -0.6, 0.2]}>
                    <Box args={[0.28, 0.58, 0.28]}>
                        <meshStandardMaterial color="#1f1f24" roughness={0.25} metalness={0.85} />
                    </Box>
                </group>
                <group position={[0.8, -0.6, 0.2]}>
                    <Box args={[0.28, 0.58, 0.28]}>
                        <meshStandardMaterial color="#1f1f24" roughness={0.25} metalness={0.85} />
                    </Box>
                </group>

                {/* Back Accent */}
                <group position={[0.3, -0.2, -0.6]} rotation={[0, 0, -0.5]}>
                    <Box args={[0.1, 0.8, 0.1]}>
                        <meshStandardMaterial color="#3f3f46" metalness={0.8} roughness={0.2} />
                    </Box>
                    <Box args={[0.2, 0.05, 0.1]} position={[0, 0.3, 0]}>
                        <meshStandardMaterial color="#a1a1aa" metalness={0.9} roughness={0.2} />
                    </Box>
                </group>
            </group>
        </Float>
    );
}

export default function ThreeCharacter() {
    return (
        <div className="w-full h-[240px] sm:h-[340px] md:h-[440px] flex items-center justify-center touch-pan-y">
            <Canvas camera={{ position: [0, 0, 4.2] }} dpr={[1, 1.5]} gl={{ powerPreference: 'high-performance' }}>
                <ambientLight intensity={0.75} />
                <directionalLight position={[5, 8, 5]} intensity={1.8} />
                <spotLight position={[-8, 6, 8]} angle={0.3} penumbra={1} intensity={1.4} color="#93c5fd" />
                <pointLight position={[0, -8, -6]} intensity={0.8} color="#2997ff" />
                <NinjaBot />
            </Canvas>
        </div>
    );
}
