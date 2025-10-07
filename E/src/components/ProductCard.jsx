import React from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import { FaPlus } from "react-icons/fa";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="  text-center ">
      <div className="relative">
        <Link to={`/product/${product.id}`}>
          <div className="  h-35 mb-3 flex items-center justify-center rounded">
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                className="h-full object-contain p-2"
              />
            ) : (
              <span className="text-gray-400">No Image</span>
            )}
          </div>
        </Link>

        <button
          onClick={() => addToCart(product)}
          className="absolute bottom-4 right-4 bg-white text-black p-2 rounded-full shadow hover:bg-red-700 focus:outline-none"
          title="Add to Cart"
        >
          <FaPlus />
        </button>
      </div>

      <Link to={`/product/${product.id}`}>
        <h3 className="font-semibold text-lg text-gray-800 mb-1">
          {product.name}
        </h3>
        {product.weight && (
          <p className="text-sm text-gray-500 mb-1">{product.weight}</p>
        )}
        <p className="font-bold text-lg text-red-600 mb-2">
          ${parseFloat(product.price).toFixed(2)}
        </p>
      </Link>
    </div>
  );
};

export default ProductCard;
