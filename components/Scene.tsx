import React, { useRef, useMemo, forwardRef, useImperativeHandle } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, TransformControls, ContactShadows, Environment, Stars, Html } from '@react-three/drei';
import { FurnitureItem, FurnitureType, RoomDimensions, RoomMaterials, TransformMode } from '../types';
import { FurnitureModel } from './FurnitureModels';
import { TEXTURES } from '../constants';
import * as THREE from 'three';

interface SceneProps {
  items: FurnitureItem[];
  selectedId: string | null;
  roomDimensions: RoomDimensions;
  roomMaterials: RoomMaterials;
  transformMode: TransformMode;
  onSelectItem: (id: string | null) => void;
  onUpdateItem: (id: string, newPos: [number, number, number], newRot: [number, number, number]) => void;
  onUpdateItemColor?: (id: string, color: string) => void;
  isNightMode: boolean;
}

const RoomShell: React.FC<{ dimensions: RoomDimensions; materials: RoomMaterials }> = ({ dimensions, materials }) => {
    const { width, length, height } = dimensions;

    const floorConfig = TEXTURES.floor.find(t => t.id === materials.floor) || TEXTURES.floor[0];
    const wallConfig = TEXTURES.wall.find(t => t.id === materials.wall) || TEXTURES.wall[0];

    return (
        <group>
            {/* Floor */}
            <mesh 
                rotation={[-Math.PI / 2, 0, 0]} 
                position={[0, -0.01, 0]} 
                receiveShadow
            >
                <planeGeometry args={[width, length]} />
                <meshStandardMaterial 
                    color={floorConfig.color}
                    roughness={0.5}
                    metalness={0.1}
                />
            </mesh>
            
            {/* Back Wall */}
            <mesh position={[0, height / 2, -length / 2]} receiveShadow>
                 <planeGeometry args={[width, height]} />
                 <meshStandardMaterial 
                    color={wallConfig.color}
                    roughness={0.8}
                    side={THREE.FrontSide}
                 />
            </mesh>

             {/* Left Wall */}
             <mesh position={[-width / 2, height / 2, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
                 <planeGeometry args={[length, height]} />
                 <meshStandardMaterial 
                    color={wallConfig.color}
                    roughness={0.8}
                    side={THREE.FrontSide}
                 />
            </mesh>

            {/* Right Wall */}
            <mesh position={[width / 2, height / 2, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
                 <planeGeometry args={[length, height]} />
                 <meshStandardMaterial 
                    color={wallConfig.color}
                    roughness={0.8}
                    side={THREE.FrontSide}
                 />
            </mesh>
        </group>
    )
}

const DraggableFurniture: React.FC<{
    item: FurnitureItem;
    isSelected: boolean;
    mode: TransformMode;
    onSelect: () => void;
    onUpdate: (id: string, pos: [number, number, number], rot: [number, number, number]) => void;
    onUpdateColor?: (id: string, color: string) => void;
}> = ({ item, isSelected, mode, onSelect, onUpdate, onUpdateColor }) => {
    const groupRef = useRef<THREE.Group>(null);
    const popupColors = ['#ffffff', '#1f2937', '#8f5e35', '#22c55e', '#ef4444', '#3b82f6', '#fcd34d'];

    return (
        <>
            <group
                ref={groupRef}
                position={item.position}
                rotation={item.rotation}
                onClick={(e) => {
                    e.stopPropagation();
                    onSelect();
                }}
            >
               <FurnitureModel 
                    type={item.type} 
                    variantId={item.variantId} 
                    selected={isSelected} 
                    customColor={item.color}
                />
                
                {isSelected && onUpdateColor && (
                    <Html position={[0, 1.2, 0]} center className="pointer-events-none">
                        <div className="bg-white/90 backdrop-blur-sm p-2 rounded-xl shadow-xl flex gap-1.5 pointer-events-auto border border-gray-200 animate-in fade-in zoom-in duration-200">
                             {popupColors.map(color => (
                                 <button
                                    key={color}
                                    className="w-5 h-5 rounded-full border border-gray-300 hover:scale-110 transition-transform shadow-sm"
                                    style={{ backgroundColor: color }}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onUpdateColor(item.id, color);
                                    }}
                                    title={color}
                                 />
                             ))}
                        </div>
                    </Html>
                )}
            </group>

            {isSelected && (
                <TransformControls
                    object={groupRef}
                    mode={mode}
                    translationSnap={0.1}
                    rotationSnap={Math.PI / 8}
                    space="local"
                    size={0.8}
                    showY={mode === 'rotate' || item.type === FurnitureType.WALL_MIRROR || item.type === FurnitureType.SHOWER || item.type === FurnitureType.PLANT} 
                    onMouseUp={() => {
                        if (groupRef.current) {
                            const p = groupRef.current.position;
                            const r = groupRef.current.rotation;
                            onUpdate(item.id, [p.x, p.y, p.z], [r.x, r.y, r.z]);
                        }
                    }}
                />
            )}
        </>
    );
};

// Scene Content Wrapper to access gl
const SceneContent = forwardRef((props: SceneProps, ref) => {
    const { gl, scene, camera } = useThree();

    useImperativeHandle(ref, () => ({
        capture: () => {
            // Render the scene once manually to ensure fresh frame
            gl.render(scene, camera);
            const dataUrl = gl.domElement.toDataURL('image/png', 1.0);
            const link = document.createElement('a');
            link.href = dataUrl;
            link.download = `dreamspace-shot-${Date.now()}.png`;
            link.click();
        }
    }));

    return (
        <>
            {/* Dynamic Lighting System */}
            <group>
                {props.isNightMode ? (
                    // Night Mode: Warm, Moody, Artificial Lights
                    <>
                        <ambientLight intensity={0.2} color="#1e1e2e" />
                        <pointLight position={[0, 2.8, 0]} intensity={1.5} color="#fbbf24" distance={8} decay={2} castShadow />
                        <pointLight position={[-2, 1, 2]} intensity={0.5} color="#60a5fa" distance={4} />
                        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                    </>
                ) : (
                    // Day Mode: Bright, White, Sun-like
                    <>
                        <ambientLight intensity={0.7} color="#ffffff" />
                        <directionalLight 
                            position={[5, 8, 5]} 
                            intensity={1.2} 
                            castShadow 
                            shadow-mapSize={[2048, 2048]}
                            shadow-bias={-0.0001}
                        />
                        <Environment preset="apartment" blur={0.8} background />
                    </>
                )}
            </group>

            {/* Room Structure */}
            <RoomShell dimensions={props.roomDimensions} materials={props.roomMaterials} />

            {/* Render Items */}
            {props.items.map((item) => (
                <DraggableFurniture 
                    key={item.id} 
                    item={item} 
                    isSelected={props.selectedId === item.id}
                    mode={props.transformMode}
                    onSelect={() => props.onSelectItem(item.id)}
                    onUpdate={props.onUpdateItem}
                    onUpdateColor={props.onUpdateItemColor}
                />
            ))}

            {/* Improved Shadows */}
            <ContactShadows 
                position={[0, 0.01, 0]} 
                opacity={0.4} 
                scale={15} 
                blur={2.5} 
                far={1.5} 
                color="#000000"
            />

            {/* Controls */}
            <OrbitControls 
                makeDefault 
                minPolarAngle={0} 
                maxPolarAngle={Math.PI / 2.1} 
                minDistance={2} 
                maxDistance={12} 
                target={[0, 1, 0]} 
                enableDamping
                dampingFactor={0.05}
            />

            {/* Deselect Click Area */}
            <mesh 
                rotation={[-Math.PI / 2, 0, 0]} 
                position={[0, -0.05, 0]} 
                visible={false}
                onClick={() => props.onSelectItem(null)}
            >
                 <planeGeometry args={[100, 100]} />
            </mesh>
        </>
    );
});

export const Scene = forwardRef((props: SceneProps, ref) => {
  return (
    <div className={`w-full h-full relative transition-colors duration-1000 ${props.isNightMode ? 'bg-gray-900' : 'bg-gray-200'}`}>
      <Canvas shadows camera={{ position: [0, 2.5, 6], fov: 45 }} gl={{ preserveDrawingBuffer: true }}>
         <SceneContent ref={ref} {...props} />
      </Canvas>
      
      {/* Controls Overlay */}
      <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-sm p-3 rounded-xl text-xs text-gray-700 shadow-sm border border-white/50 pointer-events-none select-none">
         <div className="font-bold mb-1 uppercase tracking-wide text-gray-400 text-[10px]">Controls</div>
         <div>Left Click: Select</div>
         <div>Drag Gizmo: Move/Rotate</div>
         <div>Right Click: Orbit</div>
         <div>Scroll: Zoom</div>
      </div>
    </div>
  );
});
