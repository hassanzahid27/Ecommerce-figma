import React from "react";
import { FaShoppingCart, FaSearch } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

const Header = () => {
  const { cartItems } = useCart();
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="bg-white shadow py-4 px-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-2xl font-bold text-red-600 ml-64">BELLHOPT</div>

        <div className="flex items-center bg-gray-100 px-8 py-4 rounded-full w-full md:w-1/3 mr-0 ml-150">
          <FaSearch className="text-gray-500 mr-2" />
          <input
            type="text"
            placeholder="Search products here..."
            className="bg-transparent outline-none w-full text-sm"
          />
        </div>

        <Link to="/cart">
          <button className="bg-red-500 text-white rounded-full px-4 py-2 flex items-center">
            <FaShoppingCart className="text-xl" />
            <span className="ml-2 text-sm font-medium">{cartCount}</span>
          </button>
        </Link>
      </div>
    </header>
  );
};

export default Header;
