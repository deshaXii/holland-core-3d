import React, { useState, useRef, useEffect } from "react";
import { CATALOG_CATEGORIES, PRODUCT_VARIANTS, TEXTURES } from "../constants";
import {
  FurnitureType,
  RoomDimensions,
  RoomMaterials,
  TransformMode,
  ProductVariant,
  FurnitureItem,
} from "../types";
import {
  Plus,
  Trash2,
  MessageSquare,
  ChevronRight,
  ChevronLeft,
  Wand2,
  Box,
  X,
  Move,
  RotateCw,
  PaintBucket,
  Armchair,
  Settings,
  ShoppingCart,
  CreditCard,
  Sun,
  Moon,
  DollarSign,
  Download,
  Upload,
  Camera,
  Bath,
  ShowerHead,
  Droplets,
  Square,
  Minimize,
  Sprout,
  Circle,
  Save,
} from "lucide-react";

// --- Icon Mapping ---
const ICON_MAP: Record<string, React.ElementType> = {
  Bath: Bath,
  Circle: Circle,
  ShowerHead: ShowerHead,
  Droplets: Droplets,
  Square: Square,
  Minimize: Minimize,
  Sprout: Sprout,
};

// --- Budget Tracker Widget ---
export const BudgetTracker: React.FC<{ items: FurnitureItem[] }> = ({
  items,
}) => {
  const total = items.reduce((acc, item) => acc + item.price, 0);
  const count = items.length;

  return (
    <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md px-5 py-2 rounded-full shadow-lg border border-gray-200 z-20 flex items-center gap-4">
      <div className="flex flex-col items-start">
        <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
          Estimated Cost
        </span>
        <span className="text-lg font-bold text-gray-800">
          ${total.toLocaleString()}
        </span>
      </div>
      <div className="h-8 w-px bg-gray-200" />
      <div className="flex flex-col items-start">
        <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
          Items
        </span>
        <span className="text-sm font-semibold text-gray-700">
          {count} Units
        </span>
      </div>
    </div>
  );
};

// --- Header Cart ---
export const HeaderCart: React.FC<{ count: number; onClick: () => void }> = ({
  count,
  onClick,
}) => {
  return (
    <button
      onClick={onClick}
      className="absolute top-4 right-4 z-20 bg-white p-3 rounded-full shadow-lg border border-gray-100 hover:bg-gray-50 transition-all flex items-center gap-2"
    >
      <div className="relative">
        <ShoppingCart size={20} className="text-gray-700" />
        {count > 0 && (
          <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
            {count}
          </span>
        )}
      </div>
    </button>
  );
};

// --- Toolbar ---
interface ToolbarProps {
  onDelete: () => void;
  onClear: () => void;
  hasSelection: boolean;
  mode: TransformMode;
  onToggleMode: () => void;
  isNightMode: boolean;
  onToggleNightMode: () => void;
  onExport: () => void;
  onImport: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onScreenshot: () => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  onDelete,
  onClear,
  hasSelection,
  mode,
  onToggleMode,
  isNightMode,
  onToggleNightMode,
  onExport,
  onImport,
  onScreenshot,
}) => {
  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 z-30 pointer-events-none">
      {/* Design Tools */}
      <div className="bg-white/90 backdrop-blur-md p-2 rounded-2xl shadow-xl border border-gray-200 flex items-center gap-1 pointer-events-auto">
        <button
          onClick={onToggleMode}
          className="p-3 rounded-xl hover:bg-gray-100 text-gray-700 transition-all"
          title={`Current Mode: ${mode === "translate" ? "Move" : "Rotate"}`}
        >
          {mode === "translate" ? <Move size={20} /> : <RotateCw size={20} />}
        </button>
        <button
          onClick={onToggleNightMode}
          className={`p-3 rounded-xl hover:bg-gray-100 transition-all ${
            isNightMode ? "text-yellow-500" : "text-gray-700"
          }`}
          title="Toggle Day/Night"
        >
          {isNightMode ? <Moon size={20} /> : <Sun size={20} />}
        </button>
        <div className="w-px h-8 bg-gray-200 mx-1" />
        <button
          onClick={onDelete}
          disabled={!hasSelection}
          className="p-3 rounded-xl hover:bg-red-50 text-gray-400 hover:text-red-500 disabled:opacity-30 disabled:hover:bg-transparent transition-all"
          title="Delete Selected"
        >
          <Trash2 size={20} />
        </button>
        <button
          onClick={onClear}
          className="p-3 rounded-xl hover:bg-red-50 text-gray-400 hover:text-red-500 transition-all"
          title="Clear Room"
        >
          <X size={20} />
        </button>
      </div>

      {/* File Operations */}
      <div className="bg-white/90 backdrop-blur-md p-2 rounded-2xl shadow-xl border border-gray-200 flex items-center gap-1 pointer-events-auto">
        <button
          onClick={onScreenshot}
          className="p-3 rounded-xl hover:bg-gray-100 text-gray-700 transition-all"
          title="Take Screenshot"
        >
          <Camera size={20} />
        </button>
        <button
          onClick={onExport}
          className="p-3 rounded-xl hover:bg-gray-100 text-gray-700 transition-all"
          title="Save Design"
        >
          <Download size={20} />
        </button>
        <label
          className="p-3 rounded-xl hover:bg-gray-100 text-gray-700 transition-all cursor-pointer"
          title="Load Design"
        >
          <Upload size={20} />
          <input
            type="file"
            onChange={onImport}
            accept=".json"
            className="hidden"
          />
        </label>
      </div>
    </div>
  );
};

// --- Room Setup Modal ---
interface SetupModalProps {
  onComplete: (dimensions: RoomDimensions) => void;
}

export const SetupModal: React.FC<SetupModalProps> = ({ onComplete }) => {
  const [dims, setDims] = useState({ width: 6, length: 6, height: 3 });

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full border border-white/20">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-600 rounded-2xl mb-4 shadow-blue-200 shadow-lg text-white transform rotate-3">
            <Box className="w-8 h-8" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900">
            Design Your Space
          </h2>
          <p className="text-gray-500 mt-2">
            Enter dimensions to start your premium renovation.
          </p>
        </div>

        <div className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">
              Room Width (m)
            </label>
            <input
              type="number"
              min="2"
              max="20"
              step="0.1"
              value={dims.width}
              onChange={(e) =>
                setDims({ ...dims, width: Number(e.target.value) })
              }
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-semibold text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">
              Room Length (m)
            </label>
            <input
              type="number"
              min="2"
              max="20"
              step="0.1"
              value={dims.length}
              onChange={(e) =>
                setDims({ ...dims, length: Number(e.target.value) })
              }
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-semibold text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">
              Ceiling Height (m)
            </label>
            <input
              type="number"
              min="2"
              max="6"
              step="0.1"
              value={dims.height}
              onChange={(e) =>
                setDims({ ...dims, height: Number(e.target.value) })
              }
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-semibold text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
            />
          </div>
        </div>

        <button
          onClick={() => onComplete(dims)}
          className="w-full mt-8 bg-gray-900 text-white font-bold py-4 rounded-xl hover:bg-black transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
        >
          Create Project <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
};

// --- Cart Modal ---
interface CartModalProps {
  items: FurnitureItem[];
  onClose: () => void;
}

export const CartModal: React.FC<CartModalProps> = ({ items, onClose }) => {
  const total = items.reduce((acc, item) => acc + item.price, 0);

  const handleCheckout = () => {
    alert(`Checkout successful! Total amount charged: $${total}`);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex justify-end">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center bg-gray-50">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <ShoppingCart className="text-blue-600" /> Bill of Quantities
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-200 rounded-full transition"
          >
            <X size={20} className="text-gray-500" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="text-center text-gray-500 mt-10">
              <p>No items added yet.</p>
              <p className="text-sm mt-1">
                Start designing to generate your BOQ.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center p-4 border border-gray-100 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow"
                >
                  <div>
                    <div className="font-bold text-gray-800">{item.name}</div>
                    <div className="text-xs text-gray-400 mt-0.5 uppercase tracking-wide">
                      {item.variantId}
                    </div>
                  </div>
                  <div className="font-bold text-blue-600">${item.price}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-6 border-t border-gray-200 bg-gray-50">
          <div className="flex justify-between items-center mb-6 text-xl font-bold text-gray-900">
            <span>Grand Total</span>
            <span>${total.toLocaleString()}</span>
          </div>
          <button
            onClick={handleCheckout}
            disabled={items.length === 0}
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-blue-200 shadow-lg"
          >
            <CreditCard size={20} /> Request Quote
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Sidebar ---
interface SidebarProps {
  onAddItem: (type: FurnitureType, variant: ProductVariant) => void;
  materials: RoomMaterials;
  onUpdateMaterials: (newMaterials: RoomMaterials) => void;
}

interface TextureOption {
  id: string;
  label: string;
  color: string;
}

const TexturePicker: React.FC<{
  label: string;
  value: string;
  options: TextureOption[];
  onChange: (id: string) => void;
}> = ({ label, value, options, onChange }) => {
  return (
    <div className="mb-6">
      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-3">
        {label}
      </label>
      <div className="grid grid-cols-2 gap-3">
        {options.map((opt) => (
          <button
            key={opt.id}
            onClick={() => onChange(opt.id)}
            className={`flex items-center gap-3 p-2 rounded-lg border text-left transition-all group ${
              value === opt.id
                ? "border-blue-500 bg-blue-50/50 ring-1 ring-blue-500"
                : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
            }`}
          >
            <div
              className="w-10 h-10 rounded-md shadow-sm border border-black/5"
              style={{ backgroundColor: opt.color }}
            ></div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold text-gray-700 group-hover:text-gray-900 truncate">
                {opt.label}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export const Sidebar: React.FC<SidebarProps> = ({
  onAddItem,
  materials,
  onUpdateMaterials,
}) => {
  const [tab, setTab] = useState<"add" | "room">("add");
  const [selectedCategory, setSelectedCategory] =
    useState<FurnitureType | null>(null);

  return (
    <div className="w-80 bg-white border-r border-gray-200 h-full flex flex-col overflow-hidden shadow-2xl z-10">
      <div className="p-5 border-b border-gray-100">
        <h1 className="text-xl font-extrabold flex items-center gap-2 text-gray-900 tracking-tight">
          <div className="bg-blue-600 text-white p-1 rounded-md">
            <Box className="w-5 h-5" />
          </div>
          HollandCore
        </h1>
        <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mt-2 pl-9">
          Premium Finishes
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 p-1 mx-4 mt-4 bg-gray-100 rounded-lg">
        <button
          onClick={() => {
            setTab("add");
            setSelectedCategory(null);
          }}
          className={`flex-1 py-2 text-xs font-bold rounded-md flex items-center justify-center gap-2 transition-all ${
            tab === "add"
              ? "bg-white text-gray-900 shadow-sm"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          <Armchair size={14} /> Catalog
        </button>
        <button
          onClick={() => setTab("room")}
          className={`flex-1 py-2 text-xs font-bold rounded-md flex items-center justify-center gap-2 transition-all ${
            tab === "room"
              ? "bg-white text-gray-900 shadow-sm"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          <PaintBucket size={14} /> Finishes
        </button>
      </div>

      <div className="flex-1 overflow-y-auto bg-white custom-scrollbar">
        {tab === "add" && !selectedCategory && (
          <div className="p-4 grid grid-cols-2 gap-3">
            {CATALOG_CATEGORIES.map((cat) => {
              const IconComp = ICON_MAP[cat.icon] || Box;
              return (
                <button
                  key={cat.type}
                  onClick={() => setSelectedCategory(cat.type)}
                  className="flex flex-col items-center justify-center p-4 border border-gray-100 bg-gray-50 rounded-xl hover:border-blue-500 hover:shadow-md hover:bg-white transition-all group aspect-square"
                >
                  <div className="w-12 h-12 bg-white shadow-sm rounded-full flex items-center justify-center mb-3 group-hover:bg-blue-50 text-gray-400 group-hover:text-blue-600 transition-colors">
                    <IconComp size={24} />
                  </div>
                  <span className="text-xs font-bold text-center text-gray-600 group-hover:text-gray-900">
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {tab === "add" && selectedCategory && (
          <div className="p-4">
            <button
              onClick={() => setSelectedCategory(null)}
              className="flex items-center gap-1 text-xs font-bold text-gray-400 hover:text-gray-900 mb-4 uppercase tracking-wide transition-colors"
            >
              <ChevronLeft size={14} /> Back to Categories
            </button>
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              {
                CATALOG_CATEGORIES.find((c) => c.type === selectedCategory)
                  ?.label
              }
            </h2>

            <div className="space-y-4">
              {PRODUCT_VARIANTS[selectedCategory]?.map((variant) => (
                <div
                  key={variant.id}
                  className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg hover:border-gray-300 transition-all group"
                >
                  <div className="h-32 bg-gray-50 flex items-center justify-center relative group-hover:bg-gray-100 transition-colors">
                    <Box
                      className="text-gray-300 group-hover:scale-110 transition-transform duration-300"
                      size={40}
                    />
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur text-gray-800 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wide shadow-sm">
                      {variant.style}
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 text-sm mb-1">
                      {variant.name}
                    </h3>
                    <div className="flex justify-between items-end mt-3">
                      <span className="font-extrabold text-blue-600 text-lg">
                        ${variant.price}
                      </span>
                      <button
                        onClick={() => onAddItem(selectedCategory, variant)}
                        className="bg-gray-900 text-white w-8 h-8 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors shadow-md"
                        title="Add to Room"
                      >
                        <Plus size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "room" && (
          <div className="p-4">
            <h2 className="text-lg font-bold text-gray-900 mb-6 pb-4 border-b border-gray-100">
              Material Selection
            </h2>

            <TexturePicker
              label="Flooring"
              value={materials.floor}
              options={TEXTURES.floor}
              onChange={(id) => onUpdateMaterials({ ...materials, floor: id })}
            />

            <div className="h-px bg-gray-100 my-8" />
            <TexturePicker
              label="Walls"
              value={materials.wall}
              options={TEXTURES.wall}
              onChange={(id) => onUpdateMaterials({ ...materials, wall: id })}
            />
          </div>
        )}
      </div>
    </div>
  );
};
