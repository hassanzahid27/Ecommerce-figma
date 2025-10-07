import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import ProductGrid from "../components/ProductGrid";
import HeroSection from "../components/HeroSection";

const allProducts = [
  {
    id: 1,
    name: "Strawberry",
    category: "Grocery",
    price: "$1.20",
    stock: "Low stock",
  },
  {
    id: 2,
    name: "Apple green",
    category: "Grocery",
    price: "$2.00",
  },
  {
    id: 3,
    name: "Whiskey Pack",
    category: "Packages",
    price: "$129.65",
  },
  {
    id: 4,
    name: "Soft Drinks",
    category: "Packages",
    price: "$9.65",
  },
];

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState("Grocery");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const filtered = allProducts.filter(
    (item) => item.category === selectedCategory
  );

  return (
    <div className="flex flex-col">
      <HeroSection onToggleSidebar={() => setIsSidebarOpen(true)} />

      <div className="flex relative">
        <Sidebar
          selected={selectedCategory}
          onSelect={setSelectedCategory}
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
        />

        {/* Main product area */}
        <main className="flex-1 p-4">
          <ProductGrid title={selectedCategory} products={filtered} />
        </main>
      </div>
    </div>
  );
};

export default Home;
