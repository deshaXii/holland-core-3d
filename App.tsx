import React, { useState, useCallback, useEffect, useRef } from "react";
import { Scene } from "./components/Scene";
import {
  Sidebar,
  Toolbar,
  SetupModal,
  CartModal,
  HeaderCart,
  BudgetTracker,
} from "./components/Interface";
import {
  FurnitureItem,
  FurnitureType,
  RoomDimensions,
  RoomMaterials,
  TransformMode,
  ProductVariant,
} from "./types";
import { TEXTURES } from "./constants";

const STORAGE_KEY = "HollandCore_design_v1";

const App: React.FC = () => {
  // Room Configuration
  const [isSetupComplete, setIsSetupComplete] = useState(false);
  const [roomDimensions, setRoomDimensions] = useState<RoomDimensions>({
    width: 6,
    length: 6,
    height: 3,
  });
  const [roomMaterials, setRoomMaterials] = useState<RoomMaterials>({
    floor: TEXTURES.floor[0].id,
    wall: TEXTURES.wall[0].id,
    ceiling: "#ffffff",
  });

  // Scene State
  const [items, setItems] = useState<FurnitureItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [transformMode, setTransformMode] =
    useState<TransformMode>("translate");

  // Environment State
  const [isNightMode, setIsNightMode] = useState(false);

  // UI State
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Ref for Scene to handle Screenshot
  const sceneRef = useRef<{ capture: () => void } | null>(null);

  // Load from Storage on Mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data.items && data.roomDimensions) {
          setItems(data.items);
          setRoomDimensions(data.roomDimensions);
          setRoomMaterials(data.roomMaterials);
          setIsSetupComplete(true);
        }
      } catch (e) {
        console.error("Failed to load design", e);
      }
    }
  }, []);

  // Save to Storage on Change
  useEffect(() => {
    if (isSetupComplete) {
      const data = {
        items,
        roomDimensions,
        roomMaterials,
        timestamp: Date.now(),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
  }, [items, roomDimensions, roomMaterials, isSetupComplete]);

  const handleSetupComplete = (dims: RoomDimensions) => {
    setRoomDimensions(dims);
    setIsSetupComplete(true);
  };

  const handleAddItem = (type: FurnitureType, variant: ProductVariant) => {
    const newItem: FurnitureItem = {
      id: `item-${Date.now()}`,
      type,
      variantId: variant.id,
      name: variant.name,
      price: variant.price,
      position: [0, 0, 0],
      rotation: [0, 0, 0],
    };
    setItems((prev) => [...prev, newItem]);
    setSelectedId(newItem.id);
    setTransformMode("translate");
  };

  const handleUpdateItem = useCallback(
    (
      id: string,
      newPos: [number, number, number],
      newRot: [number, number, number]
    ) => {
      setItems((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, position: newPos, rotation: newRot }
            : item
        )
      );
    },
    []
  );

  const handleUpdateItemColor = (id: string, color: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, color: color } : item))
    );
  };

  const handleSelectItem = (id: string | null) => {
    setSelectedId(id);
  };

  const handleDeleteItem = () => {
    if (selectedId) {
      setItems((prev) => prev.filter((item) => item.id !== selectedId));
      setSelectedId(null);
    }
  };

  const handleClearAll = () => {
    if (
      window.confirm(
        "Are you sure you want to clear the entire room? This cannot be undone."
      )
    ) {
      setItems([]);
      setSelectedId(null);
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const handleApplyLayout = (newItems: FurnitureItem[]) => {
    const enrichedItems = newItems.map((item) => ({
      ...item,
      variantId: item.variantId || "default",
      price: item.price || 100,
      name: item.name || "AI Generated Item",
    }));
    setItems(enrichedItems);
    setSelectedId(null);
  };

  const toggleTransformMode = () => {
    setTransformMode((prev) => (prev === "translate" ? "rotate" : "translate"));
  };

  // --- Export / Import / Screenshot Features ---

  const handleExport = () => {
    const data = {
      items,
      roomDimensions,
      roomMaterials,
      version: "1.0",
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `HollandCore-design-${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        if (data.items && data.roomDimensions) {
          setItems(data.items);
          setRoomDimensions(data.roomDimensions);
          if (data.roomMaterials) setRoomMaterials(data.roomMaterials);
          setIsSetupComplete(true);
        } else {
          alert("Invalid project file format.");
        }
      } catch (err) {
        alert("Failed to parse project file.");
      }
    };
    reader.readAsText(file);
    // Reset input
    e.target.value = "";
  };

  const handleScreenshot = () => {
    if (sceneRef.current) {
      sceneRef.current.capture();
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-gray-100">
      {!isSetupComplete && <SetupModal onComplete={handleSetupComplete} />}

      {/* Sidebar - Item Catalog & Room Settings */}
      <Sidebar
        onAddItem={handleAddItem}
        materials={roomMaterials}
        onUpdateMaterials={setRoomMaterials}
      />

      {/* Main Content Area */}
      <div className="flex-1 relative h-full">
        <HeaderCart count={items.length} onClick={() => setIsCartOpen(true)} />

        {/* Budget Tracker Widget */}
        <BudgetTracker items={items} />

        {/* 3D Scene */}
        <Scene
          ref={sceneRef}
          items={items}
          selectedId={selectedId}
          roomDimensions={roomDimensions}
          roomMaterials={roomMaterials}
          transformMode={transformMode}
          onSelectItem={handleSelectItem}
          onUpdateItem={handleUpdateItem}
          onUpdateItemColor={handleUpdateItemColor}
          isNightMode={isNightMode}
        />

        {/* Floating Toolbar */}
        <Toolbar
          onDelete={handleDeleteItem}
          onClear={handleClearAll}
          hasSelection={!!selectedId}
          mode={transformMode}
          onToggleMode={toggleTransformMode}
          isNightMode={isNightMode}
          onToggleNightMode={() => setIsNightMode(!isNightMode)}
          onExport={handleExport}
          onImport={handleImport}
          onScreenshot={handleScreenshot}
        />

        {/* Cart Modal */}
        {isCartOpen && (
          <CartModal items={items} onClose={() => setIsCartOpen(false)} />
        )}
      </div>
    </div>
  );
};

export default App;
