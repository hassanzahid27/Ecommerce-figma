import React from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import productsData from "../data/Products";
import ProductCard from "./ProductCard";
import Header from "./Header";
import Footer from "./Footer";

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = productsData.find((p) => p.id === parseInt(id));
  if (!product) return <div className="p-8">Product not found</div>;

  const related = productsData.filter(
    (item) => item.category === product.category && item.id !== product.id
  );

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <div className="p-6 max-w-5xl mx-auto flex-1">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="rounded-lg h-96 flex items-center justify-center">
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                className="object-contain max-h-96"
              />
            ) : (
              <span className="text-gray-400 text-2xl">No Image Available</span>
            )}
          </div>

          <div>
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
            <p className="text-lg font-semibold text-green-600 mb-2">
              ${product.price}
            </p>
            <p className="text-gray-600 mb-4">
              {product.description || "This is a great product you'll love."}
            </p>
            <p className="mb-2 text-sm text-yellow-600 font-medium">
              {product.stock || "In Stock"}
            </p>
            <button
              className="bg-red-500 text-white px-6 py-2 rounded hover:bg-gray-800"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>
            <div className="mt-6 p-4 border-l-4 border-green-500 bg-green-50 text-sm text-gray-700">
              Satisfaction guaranteed. Easy returns.
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-semibold mb-4">Related Items</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default ProductDetail;
