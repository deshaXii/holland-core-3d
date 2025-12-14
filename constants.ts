import { FurnitureType, ProductVariant } from './types';

export const ROOM_SIZE = 6; 
export const WALL_HEIGHT = 3;

// Simple Material Colors
export const TEXTURES = {
    floor: [
        { id: 'floor_wood', label: 'Oak Wood', color: '#8f5e35' },
        { id: 'floor_tile_white', label: 'White Tile', color: '#e5e7eb' },
        { id: 'floor_concrete', label: 'Concrete', color: '#9ca3af' },
        { id: 'floor_dark', label: 'Dark Stone', color: '#374151' },
        { id: 'floor_marble', label: 'Marble', color: '#f5f5f5' },
    ],
    wall: [
        { id: 'wall_white', label: 'White Paint', color: '#ffffff' },
        { id: 'wall_blue', label: 'Soft Blue', color: '#bfdbfe' },
        { id: 'wall_green', label: 'Sage Green', color: '#bbf7d0' },
        { id: 'wall_grey', label: 'Light Grey', color: '#f3f4f6' },
        { id: 'wall_dark', label: 'Accent Dark', color: '#1f2937' },
        { id: 'wall_beige', label: 'Warm Beige', color: '#fef3c7' },
    ]
};

// Product Catalog with Pricing and Styles
export const PRODUCT_VARIANTS: Record<FurnitureType, ProductVariant[]> = {
    [FurnitureType.TOILET]: [
        { id: 'toilet_classic', name: 'Classic Porcelain Toilet', price: 150, style: 'classic', dimensions: { x: 0.4, y: 0.6, z: 0.6 } },
        { id: 'toilet_modern_hung', name: 'Floating Wall Toilet', price: 350, style: 'modern', dimensions: { x: 0.4, y: 0.4, z: 0.5 } },
        { id: 'toilet_smart', name: 'Smart Bidet Toilet', price: 1200, style: 'modern', dimensions: { x: 0.45, y: 0.55, z: 0.65 } },
        { id: 'toilet_minimal', name: 'Cube Tankless', price: 600, style: 'minimalist', dimensions: { x: 0.4, y: 0.5, z: 0.55 } },
    ],
    [FurnitureType.BATHTUB]: [
        { id: 'tub_standard', name: 'Standard Alcove Tub', price: 400, style: 'classic', dimensions: { x: 1.8, y: 0.6, z: 0.8 } },
        { id: 'tub_freestanding', name: 'Luxury Freestanding Tub', price: 1200, style: 'modern', dimensions: { x: 1.7, y: 0.7, z: 0.8 } },
        { id: 'tub_modern', name: 'Modern Egg Tub', price: 1500, style: 'minimalist', dimensions: { x: 1.7, y: 0.7, z: 0.9 } },
        { id: 'tub_clawfoot', name: 'Vintage Clawfoot Tub', price: 950, style: 'rustic', dimensions: { x: 1.6, y: 0.7, z: 0.75 } },
        { id: 'tub_corner', name: 'Corner Spa Tub', price: 1800, style: 'modern', dimensions: { x: 1.5, y: 0.6, z: 1.5 } },
    ],
    [FurnitureType.SINK_CABINET]: [
        { id: 'sink_pedestal', name: 'Classic Pedestal Sink', price: 120, style: 'classic', dimensions: { x: 0.6, y: 0.9, z: 0.5 } },
        { id: 'sink_double_vanity', name: 'Double Wood Vanity', price: 850, style: 'modern', dimensions: { x: 1.4, y: 0.85, z: 0.55 } },
        { id: 'sink_floating', name: 'Floating Minimalist', price: 450, style: 'minimalist', dimensions: { x: 0.8, y: 0.5, z: 0.5 } },
        { id: 'sink_vessel_stone', name: 'Stone Vessel Stand', price: 700, style: 'rustic', dimensions: { x: 1.0, y: 0.85, z: 0.5 } },
    ],
    [FurnitureType.SHOWER]: [
        { id: 'shower_corner', name: 'Corner Glass Cabin', price: 600, style: 'modern', dimensions: { x: 1.0, y: 2.2, z: 1.0 } },
        { id: 'shower_open', name: 'Open Walk-In Panel', price: 450, style: 'minimalist', dimensions: { x: 1.2, y: 2.2, z: 0.1 } },
        { id: 'shower_industrial', name: 'Industrial Grid Shower', price: 800, style: 'industrial', dimensions: { x: 1.2, y: 2.2, z: 0.05 } },
    ],
    [FurnitureType.WALL_MIRROR]: [
        { id: 'mirror_round', name: 'Round LED Mirror', price: 180, style: 'modern', dimensions: { x: 0.8, y: 0.8, z: 0.05 } },
        { id: 'mirror_rect', name: 'Large Rectangular Mirror', price: 120, style: 'classic', dimensions: { x: 1.2, y: 0.9, z: 0.05 } },
        { id: 'mirror_arch', name: 'Arched Vanity Mirror', price: 220, style: 'classic', dimensions: { x: 0.7, y: 1.0, z: 0.05 } },
        { id: 'mirror_oval_gold', name: 'Vintage Oval Gold', price: 150, style: 'rustic', dimensions: { x: 0.6, y: 0.9, z: 0.05 } },
    ],
    [FurnitureType.PLANT]: [
        { id: 'plant_monstera', name: 'Potted Monstera', price: 45, style: 'modern', dimensions: { x: 0.5, y: 1.2, z: 0.5 } },
        { id: 'plant_snake', name: 'Snake Plant', price: 35, style: 'modern', dimensions: { x: 0.3, y: 0.8, z: 0.3 } },
        { id: 'decor_towel_rack', name: 'Heated Towel Rack', price: 200, style: 'modern', dimensions: { x: 0.6, y: 1.2, z: 0.1 } },
        { id: 'decor_shelf', name: 'Floating Shelf Set', price: 60, style: 'minimalist', dimensions: { x: 0.8, y: 0.3, z: 0.2 } },
    ],
    [FurnitureType.RUG]: [
        { id: 'rug_shaggy', name: 'Soft Shag Rug', price: 80, style: 'modern', dimensions: { x: 1.5, y: 0.03, z: 1.0 } },
        { id: 'rug_woven', name: 'Woven Jute Rug', price: 55, style: 'rustic', dimensions: { x: 1.5, y: 0.02, z: 1.0 } },
        { id: 'rug_round', name: 'Round Cotton Rug', price: 45, style: 'modern', dimensions: { x: 1.2, y: 0.02, z: 1.2 } },
        { id: 'rug_runner', name: 'Persian Runner', price: 120, style: 'classic', dimensions: { x: 2.0, y: 0.02, z: 0.8 } },
    ]
};

export const CATALOG_CATEGORIES = [
    { type: FurnitureType.TOILET, label: 'Toilets', icon: 'Circle' },
    { type: FurnitureType.BATHTUB, label: 'Bathtubs', icon: 'Bath' },
    { type: FurnitureType.SHOWER, label: 'Showers', icon: 'ShowerHead' },
    { type: FurnitureType.SINK_CABINET, label: 'Sinks & Vanities', icon: 'Droplets' },
    { type: FurnitureType.WALL_MIRROR, label: 'Mirrors', icon: 'Square' },
    { type: FurnitureType.RUG, label: 'Rugs', icon: 'Minimize' },
    { type: FurnitureType.PLANT, label: 'Decor', icon: 'Sprout' },
];