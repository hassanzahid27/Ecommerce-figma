import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import HeroSection from "./components/HeroSection";
import Sidebar from "./components/Sidebar";
import ProductGrid from "./components/ProductGrid";
import Footer from "./components/Footer";
import ProductDetail from "./components/ProductDetail";
import productsData from "./data/Products";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState(
    "Fruits and Vegetables"
  );
  const [showAll, setShowAll] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const filteredProducts = showAll
    ? productsData
    : productsData.filter((product) => product.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white flex flex-col w-full">
      <HeroSection setIsSidebarOpen={setIsSidebarOpen} />

      <div className="flex flex-col md:flex-row flex-1 w-full">
        <Sidebar
          selectedCategory={selectedCategory}
          onSelect={(category) => {
            setSelectedCategory(category);
            setShowAll(false);
            setIsSidebarOpen(false);
          }}
          setShowAll={setShowAll}
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
        />

        <main className="flex-1 px-4 sm:px-6 py-4 w-full">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
            <h2 className="text-xl sm:text-2xl font-semibold">
              {showAll ? "All Products" : selectedCategory}
            </h2>
            {!showAll && (
              <button
                onClick={() => setShowAll(true)}
                className="text-blue-600 hover:underline text-sm sm:text-base"
              >
                See all
              </button>
            )}
          </div>

          {showAll ? (
            Object.entries(
              productsData.reduce((acc, product) => {
                acc[product.category] = acc[product.category] || [];
                acc[product.category].push(product);
                return acc;
              }, {})
            ).map(([category, products]) => (
              <div key={category} className="mb-8">
                <h3 className="text-lg sm:text-xl font-bold mb-4">
                  {category}
                </h3>
                <ProductGrid products={products} />
              </div>
            ))
          ) : (
            <ProductGrid products={filteredProducts} />
          )}
        </main>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/product/:id" element={<ProductDetail />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
    </Routes>
  );
};

export default App;
