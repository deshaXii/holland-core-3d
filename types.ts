import { Vector3, Euler } from 'three';
import React from 'react';

export enum FurnitureType {
  BATHTUB = 'BATHTUB',
  TOILET = 'TOILET',
  SINK_CABINET = 'SINK_CABINET',
  SHOWER = 'SHOWER',
  PLANT = 'PLANT',
  WALL_MIRROR = 'WALL_MIRROR',
  RUG = 'RUG'
}

export interface ProductVariant {
    id: string;
    name: string;
    price: number;
    description?: string;
    style: 'modern' | 'classic' | 'industrial' | 'minimalist' | 'rustic';
    dimensions?: { x: number, y: number, z: number };
}

export interface FurnitureItem {
  id: string;
  type: FurnitureType;
  variantId: string; // The specific product ID selected
  price: number;
  name: string;
  position: [number, number, number];
  rotation: [number, number, number];
  color?: string;
  material?: string; // New property for custom material/texture
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export type DesignStyle = 'modern' | 'rustic' | 'minimalist' | 'industrial' | 'scandinavian';

export interface RoomDimensions {
  width: number;
  length: number;
  height: number;
}

export interface RoomMaterials {
  floor: string; // ID of the texture/material
  wall: string; // ID of the texture/material
  ceiling: string;
}

export type TransformMode = 'translate' | 'rotate';

// Augment JSX IntrinsicElements to include Three.js elements used in React Three Fiber
// We augment both the global JSX namespace and React.JSX namespace to handle different project configurations.
declare global {
  namespace JSX {
    interface IntrinsicElements {
      group: any;
      mesh: any;
      meshStandardMaterial: any;
      planeGeometry: any;
      // Added cylinderGeometry and sphereGeometry to fix TypeScript errors
      cylinderGeometry: any;
      sphereGeometry: any;
      ambientLight: any;
      directionalLight: any;
      pointLight: any;
      primitive: any;
    }
  }

  // Support for React 18+ type definitions where JSX might be namespaced under React
  namespace React {
    namespace JSX {
      interface IntrinsicElements {
        group: any;
        mesh: any;
        meshStandardMaterial: any;
        planeGeometry: any;
        // Added cylinderGeometry and sphereGeometry to fix TypeScript errors
        cylinderGeometry: any;
        sphereGeometry: any;
        ambientLight: any;
        directionalLight: any;
        pointLight: any;
        primitive: any;
      }
    }
  }
}