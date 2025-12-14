import React from 'react';
import { FurnitureType } from '../types';
import { Box, Cylinder, Sphere, Torus, RoundedBox, Cone } from '@react-three/drei';
import * as THREE from 'three';

interface ModelProps {
  type: FurnitureType;
  variantId: string;
  selected?: boolean;
  customColor?: string;
}

// Helper for materials
const Material: React.FC<{ 
    color: string; 
    roughness?: number; 
    metalness?: number; 
    transparent?: boolean; 
    opacity?: number; 
    selected?: boolean; 
    emissive?: string;
    customColor?: string;
}> = ({ color, roughness = 0.5, metalness = 0, transparent = false, opacity = 1, selected, emissive, customColor }) => (
    <meshStandardMaterial 
        color={selected ? '#3b82f6' : (customColor || color)} 
        roughness={selected ? 0.6 : roughness}
        metalness={selected ? 0.1 : metalness}
        transparent={transparent}
        opacity={opacity}
        emissive={emissive ? emissive : undefined}
        side={THREE.DoubleSide}
    />
);

export const FurnitureModel: React.FC<ModelProps> = ({ type, variantId, selected, customColor }) => {
  
  switch (type) {
    case FurnitureType.TOILET:
        if (variantId === 'toilet_smart') {
            return (
                <group>
                    {/* Sleek Base */}
                    <RoundedBox args={[0.38, 0.45, 0.6]} radius={0.05} smoothness={4} position={[0, 0.225, 0]}>
                        <Material color="#ffffff" roughness={0.1} selected={selected} customColor={customColor} />
                    </RoundedBox>
                     {/* Back Unit */}
                    <RoundedBox args={[0.4, 0.5, 0.15]} radius={0.02} position={[0, 0.5, -0.22]}>
                        <Material color="#ffffff" roughness={0.1} selected={selected} customColor={customColor} />
                    </RoundedBox>
                    {/* Lid - Auto open look */}
                     <RoundedBox args={[0.39, 0.05, 0.62]} radius={0.02} position={[0, 0.48, 0.02]} rotation={[-0.2, 0, 0]}>
                        <Material color="#f3f4f6" roughness={0.1} selected={selected} customColor={customColor} />
                    </RoundedBox>
                    {/* Control Panel Light */}
                    <Box args={[0.1, 0.01, 0.01]} position={[0, 0.7, -0.15]}>
                        <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={2} />
                    </Box>
                </group>
            )
        }
        if (variantId === 'toilet_minimal') {
            return (
                <group>
                    {/* Cube Shape */}
                    <RoundedBox args={[0.4, 0.42, 0.55]} radius={0.02} smoothness={2} position={[0, 0.21, 0]}>
                        <Material color="#ffffff" roughness={0.2} selected={selected} customColor={customColor} />
                    </RoundedBox>
                     {/* Seat */}
                    <Box args={[0.38, 0.02, 0.53]} position={[0, 0.43, 0]}>
                        <Material color="#ffffff" roughness={0.1} selected={selected} customColor={customColor} />
                    </Box>
                    {/* Button on side */}
                    <Cylinder args={[0.03, 0.03, 0.01]} position={[0.2, 0.35, -0.15]} rotation={[0, 0, 1.57]}>
                         <Material color="#d1d5db" metalness={0.8} selected={selected} />
                    </Cylinder>
                </group>
            )
        }
        if (variantId === 'toilet_modern_hung') {
             return (
                <group>
                    {/* Wall Connection Block */}
                    <Box args={[0.3, 0.4, 0.2]} position={[0, 0.5, -0.35]}>
                        <Material color="#ffffff" roughness={0.1} selected={selected} customColor={customColor} />
                    </Box>
                    {/* Bowl Body */}
                    <group position={[0, 0.4, -0.1]}>
                        <Cylinder args={[0.24, 0.15, 0.35]} position={[0, -0.1, 0]}>
                             <Material color="#ffffff" roughness={0.1} selected={selected} customColor={customColor} />
                        </Cylinder>
                        <Cylinder args={[0.24, 0.24, 0.1]} position={[0, 0.1, 0]}>
                             <Material color="#ffffff" roughness={0.1} selected={selected} customColor={customColor} />
                        </Cylinder>
                    </group>
                    {/* Seat & Lid */}
                    <Torus args={[0.19, 0.03, 16, 32]} position={[0, 0.56, -0.1]} scale={[1, 1, 1.3]} rotation={[1.57, 0, 0]}>
                         <Material color="#ffffff" roughness={0.1} selected={selected} />
                    </Torus>
                     <RoundedBox args={[0.38, 0.02, 0.5]} radius={0.01} smoothness={4} position={[0, 0.58, -0.15]} rotation={[-0.1, 0, 0]}>
                         <Material color="#ffffff" roughness={0.1} selected={selected} customColor={customColor} />
                    </RoundedBox>
                    {/* Flush Panel */}
                    <RoundedBox args={[0.3, 0.2, 0.02]} radius={0.01} position={[0, 1.1, -0.48]}>
                         <Material color="#d1d5db" metalness={0.5} selected={selected} />
                    </RoundedBox>
                    <Box args={[0.1, 0.08, 0.03]} position={[0, 1.1, -0.47]}>
                         <Material color="#9ca3af" metalness={0.8} selected={selected} />
                    </Box>
                </group>
             )
        }
        // Classic Toilet
        return (
            <group>
                <Cylinder args={[0.12, 0.16, 0.4]} position={[0, 0.2, -0.05]}>
                    <Material color="#ffffff" roughness={0.1} selected={selected} customColor={customColor} />
                </Cylinder>
                <Box args={[0.2, 0.45, 0.3]} position={[0, 0.4, -0.2]}>
                    <Material color="#ffffff" roughness={0.1} selected={selected} customColor={customColor} />
                </Box>
                <group position={[0, 0.42, 0.1]}>
                    <Sphere args={[0.23, 32, 32]} scale={[1, 0.75, 1.3]}>
                        <Material color="#ffffff" roughness={0.1} selected={selected} customColor={customColor} />
                    </Sphere>
                </group>
                <RoundedBox args={[0.45, 0.35, 0.2]} radius={0.02} smoothness={4} position={[0, 0.75, -0.25]}>
                    <Material color="#ffffff" roughness={0.1} selected={selected} customColor={customColor} />
                </RoundedBox>
                <RoundedBox args={[0.47, 0.05, 0.22]} radius={0.02} smoothness={4} position={[0, 0.95, -0.25]}>
                    <Material color="#ffffff" roughness={0.1} selected={selected} customColor={customColor} />
                </RoundedBox>
                <Torus args={[0.18, 0.035, 16, 32]} position={[0, 0.58, 0.1]} scale={[1, 1, 1.35]} rotation={[1.57, 0, 0]}>
                    <Material color="#ffffff" roughness={0.1} selected={selected} />
                </Torus>
            </group>
        );

    case FurnitureType.BATHTUB:
        if (variantId === 'tub_modern') {
             return (
                 <group>
                     <group position={[0, 0.4, 0]}>
                         <mesh scale={[1.7, 0.8, 0.9]} position={[0, 0, 0]}>
                             <sphereGeometry args={[0.5, 64, 64, 0, Math.PI * 2, 0, Math.PI/1.5]} />
                             <Material color="#ffffff" roughness={0.1} selected={selected} customColor={customColor} />
                         </mesh>
                     </group>
                     <group position={[0, 0.55, 0]}>
                        <mesh rotation={[-Math.PI/2, 0, 0]}>
                            <planeGeometry args={[1.2, 0.7]} />
                            <Material color="#bae6fd" roughness={0.1} transparent opacity={0.6} selected={selected} />
                        </mesh>
                     </group>
                     <group position={[0, 0, -0.7]}>
                        <Cylinder args={[0.04, 0.04, 0.9]} position={[0, 0.45, 0]}>
                            <Material color="#1f2937" metalness={0.8} selected={selected} />
                        </Cylinder>
                        <Box args={[0.04, 0.04, 0.3]} position={[0, 0.85, 0.15]}>
                             <Material color="#1f2937" metalness={0.8} selected={selected} />
                        </Box>
                     </group>
                 </group>
             )
        }
        if (variantId === 'tub_clawfoot') {
            return (
                <group>
                    {/* Main Tub Body */}
                    <group position={[0, 0.45, 0]}>
                         <RoundedBox args={[1.5, 0.5, 0.7]} radius={0.2} smoothness={4}>
                            <Material color="#ffffff" roughness={0.1} selected={selected} customColor={customColor} />
                         </RoundedBox>
                         {/* Hollow Top */}
                         <Box args={[1.4, 0.1, 0.6]} position={[0, 0.26, 0]}>
                            <Material color="#bae6fd" roughness={0.1} transparent opacity={0.6} selected={selected} />
                         </Box>
                    </group>
                    {/* Legs */}
                    {[[-0.6, -0.25, 0.25], [0.6, -0.25, 0.25], [-0.6, -0.25, -0.25], [0.6, -0.25, -0.25]].map((pos, i) => (
                        <Sphere key={i} args={[0.06]} position={[pos[0], 0.1, pos[2]] as any}>
                             <Material color="#ca8a04" metalness={0.9} roughness={0.2} selected={selected} />
                        </Sphere>
                    ))}
                    {/* Vintage Faucet */}
                     <group position={[0.75, 0.7, 0]}>
                        <Cylinder args={[0.02, 0.02, 0.2]} rotation={[0, 0, 0.5]}>
                             <Material color="#ca8a04" metalness={0.9} roughness={0.2} selected={selected} />
                        </Cylinder>
                    </group>
                </group>
            )
        }
        if (variantId === 'tub_corner') {
             return (
                 <group rotation={[0, -Math.PI/4, 0]}>
                     {/* Corner Wedge Shape */}
                     <group position={[0, 0.3, 0]}>
                        <Cylinder args={[1.0, 1.0, 0.6, 32, 1, false, 0, Math.PI/2]} position={[0, 0, 0]}>
                            <Material color="#ffffff" roughness={0.1} selected={selected} customColor={customColor} />
                        </Cylinder>
                     </group>
                     {/* Water */}
                     <Cylinder args={[0.9, 0.9, 0.02, 32, 1, false, 0, Math.PI/2]} position={[0, 0.55, 0]}>
                         <Material color="#bae6fd" roughness={0.1} transparent opacity={0.6} selected={selected} />
                     </Cylinder>
                 </group>
             )
        }
        if (variantId === 'tub_freestanding') {
            return (
                 <group>
                    <group position={[0, 0.35, 0]} scale={[1.8, 1, 1]}>
                        <mesh>
                            <cylinderGeometry args={[0.45, 0.35, 0.7, 64]} />
                             <Material color="#ffffff" roughness={0.05} selected={selected} customColor={customColor} />
                        </mesh>
                    </group>
                    <group position={[0, 0.6, 0]} scale={[1.7, 1, 1]}>
                         <mesh>
                            <cylinderGeometry args={[0.4, 0.4, 0.02, 64]} />
                            <Material color="#bae6fd" roughness={0.1} transparent opacity={0.6} selected={selected} />
                        </mesh>
                    </group>
                     <Cylinder args={[0.03, 0.03, 1.0]} position={[0.75, 0.5, 0]} >
                        <Material color="#9ca3af" metalness={0.9} selected={selected} />
                     </Cylinder>
                     <Box args={[0.2, 0.03, 0.03]} position={[0.65, 1.0, 0]} >
                        <Material color="#9ca3af" metalness={0.9} selected={selected} />
                     </Box>
                 </group>
            )
        }
        return (
            <group>
                <RoundedBox args={[1.8, 0.6, 0.8]} radius={0.02} smoothness={2} position={[0, 0.3, 0]}>
                    <Material color="#ffffff" roughness={0.2} selected={selected} customColor={customColor} />
                </RoundedBox>
                <Box args={[1.6, 0.05, 0.6]} position={[0, 0.61, 0]}>
                    <Material color="#e0f2fe" roughness={0.1} selected={selected} />
                </Box>
                 <Box args={[0.05, 0.2, 0.1]} position={[0.85, 0.6, 0]}>
                    <Material color="#cbd5e1" metalness={0.8} selected={selected} />
                </Box>
            </group>
        );

    case FurnitureType.SINK_CABINET:
        if (variantId === 'sink_floating') {
            return (
                <group>
                    {/* Floating Cabinet */}
                    <RoundedBox args={[0.8, 0.4, 0.5]} radius={0.02} smoothness={2} position={[0, 0.6, 0]}>
                        <Material color="#4b5563" roughness={0.5} selected={selected} customColor={customColor} />
                    </RoundedBox>
                    {/* Top */}
                    <Box args={[0.82, 0.02, 0.52]} position={[0, 0.81, 0]}>
                        <Material color="#ffffff" roughness={0.1} selected={selected} />
                    </Box>
                    {/* Sink Indent */}
                    <Box args={[0.5, 0.01, 0.3]} position={[0, 0.82, 0]}>
                         <Material color="#e0f2fe" roughness={0.1} selected={selected} />
                    </Box>
                    {/* Tap */}
                    <Cylinder args={[0.02, 0.02, 0.15]} position={[0, 0.9, -0.15]}>
                         <Material color="#9ca3af" metalness={1} selected={selected} />
                    </Cylinder>
                </group>
            )
        }
        if (variantId === 'sink_vessel_stone') {
             return (
                <group>
                    {/* Rustic Table */}
                    <Box args={[1.0, 0.05, 0.5]} position={[0, 0.7, 0]}>
                        <Material color="#78350f" roughness={0.9} selected={selected} customColor={customColor} />
                    </Box>
                    {/* Legs */}
                    <Cylinder args={[0.03, 0.03, 0.7]} position={[-0.45, 0.35, 0.2]}>
                        <Material color="#171717" metalness={0.5} selected={selected} />
                    </Cylinder>
                    <Cylinder args={[0.03, 0.03, 0.7]} position={[0.45, 0.35, 0.2]}>
                        <Material color="#171717" metalness={0.5} selected={selected} />
                    </Cylinder>
                    <Cylinder args={[0.03, 0.03, 0.7]} position={[-0.45, 0.35, -0.2]}>
                        <Material color="#171717" metalness={0.5} selected={selected} />
                    </Cylinder>
                    <Cylinder args={[0.03, 0.03, 0.7]} position={[0.45, 0.35, -0.2]}>
                        <Material color="#171717" metalness={0.5} selected={selected} />
                    </Cylinder>
                    
                    {/* Stone Bowl */}
                     <group position={[0, 0.85, 0]}>
                        <Cylinder args={[0.2, 0.15, 0.15, 16]} openEnded={false}>
                             <Material color="#57534e" roughness={0.9} selected={selected} />
                        </Cylinder>
                        <Torus args={[0.2, 0.02, 16, 32]} rotation={[Math.PI/2, 0, 0]} position={[0, 0.07, 0]}>
                             <Material color="#57534e" roughness={0.9} selected={selected} />
                        </Torus>
                    </group>
                     {/* Wall Tap */}
                     <Box args={[0.04, 0.04, 0.2]} position={[0, 1.0, -0.25]}>
                        <Material color="#000000" metalness={0.6} selected={selected} />
                     </Box>
                </group>
             )
        }
        if (variantId === 'sink_double_vanity') {
             return (
                <group>
                    <RoundedBox args={[1.4, 0.5, 0.55]} radius={0.02} smoothness={2} position={[0, 0.5, 0]}>
                        <Material color="#451a03" roughness={0.7} selected={selected} customColor={customColor} />
                    </RoundedBox>
                     <Box args={[0.1, 0.02, 0.02]} position={[-0.35, 0.5, 0.28]}>
                        <Material color="#fbbf24" metalness={1} selected={selected} />
                    </Box>
                     <Box args={[0.1, 0.02, 0.02]} position={[0.35, 0.5, 0.28]}>
                        <Material color="#fbbf24" metalness={1} selected={selected} />
                    </Box>
                    <Box args={[1.45, 0.04, 0.58]} position={[0, 0.77, 0]}>
                         <Material color="#ffffff" roughness={0.05} selected={selected} />
                    </Box>
                    <group position={[-0.4, 0.9, 0]}>
                        <Cylinder args={[0.2, 0.15, 0.15, 32]} openEnded={false}>
                             <Material color="#ffffff" roughness={0.1} selected={selected} />
                        </Cylinder>
                    </group>
                    <group position={[0.4, 0.9, 0]}>
                        <Cylinder args={[0.2, 0.15, 0.15, 32]} openEnded={false}>
                             <Material color="#ffffff" roughness={0.1} selected={selected} />
                        </Cylinder>
                    </group>
                     <group position={[-0.4, 1.1, -0.15]} rotation={[0.5, 0, 0]}>
                         <Cylinder args={[0.015, 0.015, 0.3]} >
                            <Material color="#000000" metalness={0.6} roughness={0.4} selected={selected} />
                        </Cylinder>
                    </group>
                     <group position={[0.4, 1.1, -0.15]} rotation={[0.5, 0, 0]}>
                         <Cylinder args={[0.015, 0.015, 0.3]} >
                            <Material color="#000000" metalness={0.6} roughness={0.4} selected={selected} />
                        </Cylinder>
                    </group>
                </group>
             )
        }
        return (
            <group>
            <Cylinder args={[0.12, 0.18, 0.8]} position={[0, 0.4, 0]}>
                <Material color="#ffffff" roughness={0.1} selected={selected} customColor={customColor} />
            </Cylinder>
            <RoundedBox args={[0.6, 0.15, 0.45]} radius={0.05} smoothness={4} position={[0, 0.85, 0]}>
                 <Material color="#ffffff" roughness={0.1} selected={selected} customColor={customColor} />
            </RoundedBox>
            <Box args={[0.5, 0.01, 0.35]} position={[0, 0.88, 0]}>
                 <Material color="#e0f2fe" roughness={0.1} selected={selected} />
            </Box>
            <group position={[0, 0.95, -0.18]}>
                <Box args={[0.04, 0.1, 0.04]}>
                    <Material color="#94a3b8" metalness={1} roughness={0.2} selected={selected} />
                </Box>
                <Box args={[0.02, 0.02, 0.1]} position={[0, 0.04, 0.05]}>
                    <Material color="#94a3b8" metalness={1} roughness={0.2} selected={selected} />
                </Box>
            </group>
            </group>
        );

    case FurnitureType.SHOWER:
        if (variantId === 'shower_industrial') {
             return (
                 <group>
                     {/* Frame */}
                     <Box args={[1.2, 2.2, 0.05]} position={[0, 1.1, 0]}>
                         <Material color="#171717" metalness={0.5} roughness={0.8} selected={selected} />
                     </Box>
                     {/* Glass Panes */}
                     <Box args={[0.55, 1.05, 0.02]} position={[-0.3, 1.65, 0]}>
                         <Material color="#a5f3fc" transparent opacity={0.3} selected={selected} />
                     </Box>
                     <Box args={[0.55, 1.05, 0.02]} position={[0.3, 1.65, 0]}>
                         <Material color="#a5f3fc" transparent opacity={0.3} selected={selected} />
                     </Box>
                     <Box args={[0.55, 1.05, 0.02]} position={[-0.3, 0.55, 0]}>
                         <Material color="#a5f3fc" transparent opacity={0.3} selected={selected} />
                     </Box>
                     <Box args={[0.55, 1.05, 0.02]} position={[0.3, 0.55, 0]}>
                         <Material color="#a5f3fc" transparent opacity={0.3} selected={selected} />
                     </Box>
                 </group>
             )
        }
        if (variantId === 'shower_open') {
             return (
                <group>
                    <Cylinder args={[0.05, 0.05, 0.01]} position={[0, 0.01, 0]}>
                        <Material color="#525252" metalness={0.8} selected={selected} />
                    </Cylinder>
                    <Box args={[1.2, 2.2, 0.02]} position={[0, 1.1, 0]}>
                        <Material color="#a5f3fc" transparent opacity={0.2} roughness={0} metalness={0.1} selected={selected} />
                    </Box>
                    <Box args={[1.22, 0.04, 0.04]} position={[0, 2.2, 0]}>
                        <Material color="#171717" metalness={0.2} roughness={0.8} selected={selected} />
                    </Box>
                    <Box args={[0.04, 2.2, 0.04]} position={[-0.58, 1.1, 0]}>
                        <Material color="#171717" metalness={0.2} roughness={0.8} selected={selected} />
                    </Box>
                     <Box args={[0.04, 2.2, 0.04]} position={[0.58, 1.1, 0]}>
                        <Material color="#171717" metalness={0.2} roughness={0.8} selected={selected} />
                    </Box>
                    <Cylinder args={[0.15, 0.15, 0.02]} position={[0, 2.1, 0.5]}>
                        <Material color="#171717" metalness={0.5} selected={selected} />
                    </Cylinder>
                    <Cylinder args={[0.02, 0.02, 0.5]} position={[0, 2.2, 0.25]} rotation={[1.57, 0, 0]}>
                        <Material color="#171717" metalness={0.5} selected={selected} />
                    </Cylinder>
                </group>
             )
        }
        return (
            <group>
            <RoundedBox args={[1.0, 0.08, 1.0]} radius={0.02} smoothness={2} position={[0, 0.04, 0]}>
                <Material color="#ffffff" roughness={0.2} selected={selected} customColor={customColor} />
            </RoundedBox>
            <Box args={[0.02, 2.2, 0.95]} position={[0.48, 1.15, 0]}>
                <Material color="#eff6ff" transparent opacity={0.3} roughness={0} selected={selected} />
            </Box>
            <Box args={[0.95, 2.2, 0.02]} position={[0, 1.15, -0.48]}>
                <Material color="#eff6ff" transparent opacity={0.3} roughness={0} selected={selected} />
            </Box>
             <Cylinder args={[0.02, 0.02, 2.2]} position={[0.48, 1.1, -0.48]}>
                <Material color="#cbd5e1" metalness={1} selected={selected} />
            </Cylinder>
            <Cylinder args={[0.05, 0.05, 0.1]} position={[0, 1.8, -0.4]} rotation={[1.57, 0, 0]}>
                 <Material color="#94a3b8" metalness={0.9} selected={selected} />
            </Cylinder>
            </group>
        );
    
    case FurnitureType.WALL_MIRROR:
        if (variantId === 'mirror_arch') {
            return (
                <group>
                    {/* Arch Frame */}
                    <group position={[0, 1.4, 0]}>
                         <Box args={[0.74, 0.7, 0.01]} position={[0, -0.15, -0.01]}>
                            <Material color="#1f2937" roughness={0.8} selected={selected} customColor={customColor} />
                         </Box>
                         <Cylinder args={[0.37, 0.37, 0.01, 32, 1, false, 0, Math.PI]} rotation={[Math.PI/2, Math.PI/2, 0]} position={[0, 0.2, -0.01]}>
                             <Material color="#1f2937" roughness={0.8} selected={selected} customColor={customColor} />
                         </Cylinder>
                         {/* Glass */}
                         <Box args={[0.7, 0.7, 0.02]} position={[0, -0.15, 0]}>
                            <Material color="#e0f2fe" metalness={1} roughness={0} selected={selected} />
                         </Box>
                         <Cylinder args={[0.35, 0.35, 0.02, 32, 1, false, 0, Math.PI]} rotation={[Math.PI/2, Math.PI/2, 0]} position={[0, 0.2, 0]}>
                             <Material color="#e0f2fe" metalness={1} roughness={0} selected={selected} />
                         </Cylinder>
                    </group>
                </group>
            )
        }
        if (variantId === 'mirror_oval_gold') {
             return (
                 <group position={[0, 1.4, 0]}>
                      <Cylinder args={[0.3, 0.3, 0.01, 32]} rotation={[Math.PI/2, 0, 0]} scale={[1, 1, 1.5]}>
                         <Material color="#e0f2fe" metalness={1} roughness={0} selected={selected} />
                      </Cylinder>
                      <Torus args={[0.3, 0.02, 16, 64]} rotation={[Math.PI/2, 0, 0]} scale={[1, 1, 1.5]}>
                           <Material color="#fbbf24" metalness={1} roughness={0.2} selected={selected} customColor={customColor} />
                      </Torus>
                 </group>
             )
        }
        if (variantId === 'mirror_round') {
            return (
                 <group>
                    <Cylinder args={[0.4, 0.4, 0.02, 64]} position={[0, 1.4, 0]} rotation={[Math.PI/2, 0, 0]}>
                         <Material color="#e0f2fe" metalness={1} roughness={0} selected={selected} />
                    </Cylinder>
                    <Torus args={[0.41, 0.015, 16, 64]} position={[0, 1.4, 0]} rotation={[Math.PI/2, 0, 0]}>
                         <meshStandardMaterial emissive="#ffffff" emissiveIntensity={2} color="#ffffff" />
                    </Torus>
                 </group>
            )
        }
        return (
            <group>
                <Box args={[1.2, 0.9, 0.02]} position={[0, 1.4, 0]}>
                     <Material color="#e0f2fe" metalness={1} roughness={0} selected={selected} />
                </Box>
                <Box args={[1.24, 0.94, 0.01]} position={[0, 1.4, -0.01]}>
                     <Material color="#1f2937" roughness={0.8} selected={selected} customColor={customColor} />
                </Box>
            </group>
        )

    case FurnitureType.PLANT:
      if (variantId === 'decor_towel_rack') {
           return (
               <group position={[0, 1.0, 0]}>
                   {/* Vertical Rails */}
                   <Cylinder args={[0.02, 0.02, 1.2]} position={[-0.25, 0, 0]}>
                       <Material color="#e5e5e5" metalness={1} roughness={0.2} selected={selected} customColor={customColor} />
                   </Cylinder>
                   <Cylinder args={[0.02, 0.02, 1.2]} position={[0.25, 0, 0]}>
                       <Material color="#e5e5e5" metalness={1} roughness={0.2} selected={selected} customColor={customColor} />
                   </Cylinder>
                   {/* Rungs */}
                   {[-0.4, -0.2, 0, 0.2, 0.4].map((y, i) => (
                       <Cylinder key={i} args={[0.015, 0.015, 0.5]} rotation={[0, 0, Math.PI/2]} position={[0, y, 0]}>
                           <Material color="#e5e5e5" metalness={1} roughness={0.2} selected={selected} customColor={customColor} />
                       </Cylinder>
                   ))}
               </group>
           )
      }
      if (variantId === 'decor_shelf') {
          return (
              <group position={[0, 1.5, 0]}>
                  {/* Shelf Board */}
                  <Box args={[0.8, 0.04, 0.2]}>
                       <Material color="#a16207" roughness={0.7} selected={selected} customColor={customColor} />
                  </Box>
                  {/* Bottles */}
                  <Cylinder args={[0.05, 0.05, 0.15]} position={[-0.2, 0.1, 0]}>
                      <Material color="#1f2937" roughness={0.4} selected={selected} />
                  </Cylinder>
                  <Cylinder args={[0.04, 0.04, 0.12]} position={[-0.05, 0.08, 0.05]}>
                       <Material color="#ffffff" roughness={0.4} selected={selected} />
                  </Cylinder>
                  <Box args={[0.1, 0.1, 0.1]} position={[0.2, 0.07, 0]}>
                       <Material color="#fcd34d" roughness={0.9} selected={selected} />
                  </Box>
              </group>
          )
      }
      if (variantId === 'plant_snake') {
           return (
               <group>
                   {/* Modern Pot */}
                   <Cylinder args={[0.15, 0.12, 0.25, 6]} position={[0, 0.125, 0]}>
                        <Material color="#374151" roughness={0.5} selected={selected} customColor={customColor} />
                   </Cylinder>
                   {/* Leaves */}
                   {[0, 1, 2, 3, 4].map((i) => (
                       <Cone key={i} args={[0.05, 0.6, 4]} position={[Math.sin(i)*0.05, 0.4, Math.cos(i)*0.05]} scale={[1, 1 + Math.random()*0.5, 1]} rotation={[Math.random()*0.1, Math.random()*3, Math.random()*0.1]}>
                           <Material color="#15803d" roughness={0.6} selected={selected} />
                       </Cone>
                   ))}
               </group>
           )
      }
      return (
        <group>
           <Cylinder args={[0.22, 0.18, 0.45, 16]} position={[0, 0.225, 0]}>
             <Material color="#fcd34d" roughness={0.6} metalness={0.5} selected={selected} customColor={customColor} />
           </Cylinder>
           <Cylinder args={[0.2, 0.2, 0.05]} position={[0, 0.4, 0]}>
             <Material color="#3f2c20" roughness={1} selected={selected} />
           </Cylinder>
           <Cylinder args={[0.02, 0.02, 0.6]} position={[0, 0.5, 0]}>
             <Material color="#166534" roughness={0.8} selected={selected} />
           </Cylinder>
           <group position={[0, 0.6, 0]}>
                <mesh position={[0.2, 0.1, 0]} rotation={[0, 0, -0.5]} scale={[1, 0.1, 1]}>
                    <sphereGeometry args={[0.25, 16, 16]} />
                    <Material color="#15803d" roughness={0.6} selected={selected} />
                </mesh>
                <mesh position={[-0.2, 0.2, 0]} rotation={[0, 0, 0.5]} scale={[1, 0.1, 1]}>
                    <sphereGeometry args={[0.25, 16, 16]} />
                    <Material color="#15803d" roughness={0.6} selected={selected} />
                </mesh>
                <mesh position={[0, 0.3, 0.2]} rotation={[0.5, 0, 0]} scale={[1, 0.1, 1]}>
                    <sphereGeometry args={[0.25, 16, 16]} />
                    <Material color="#15803d" roughness={0.6} selected={selected} />
                </mesh>
           </group>
        </group>
      );

    case FurnitureType.RUG:
        if (variantId === 'rug_round') {
            return (
                <Cylinder args={[0.6, 0.6, 0.02, 32]} position={[0, 0.01, 0]}>
                     <Material color={selected ? '#3b82f6' : (customColor || '#e5e7eb')} roughness={1} selected={selected} />
                </Cylinder>
            )
        }
        if (variantId === 'rug_runner') {
             return (
                 <Box args={[2.0, 0.02, 0.8]} position={[0, 0.01, 0]}>
                     <Material color={selected ? '#3b82f6' : (customColor || '#be123c')} roughness={1} selected={selected} />
                 </Box>
             )
        }
        const rugRoughness = variantId === 'rug_shaggy' ? 1 : 0.8;
        const rugColor = variantId === 'rug_shaggy' ? '#fbcfe8' : '#e5e5e5';
        return (
             <RoundedBox args={[1.5, 0.02, 1.0]} radius={0.05} smoothness={4} position={[0, 0.01, 0]}>
                <Material color={selected ? '#3b82f6' : (customColor || rugColor)} roughness={rugRoughness} selected={selected} />
             </RoundedBox>
        )

    default:
      return (
        <Box args={[0.5, 0.5, 0.5]} position={[0, 0.25, 0]}>
           <Material color="hotpink" selected={selected} customColor={customColor} />
        </Box>
      );
  }
};