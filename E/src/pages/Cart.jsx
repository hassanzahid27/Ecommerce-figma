import React from "react";
import { useCart } from "../context/CartContext";
import { FaPlus, FaMinus, FaTrash } from "react-icons/fa";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cartItems, increaseQuantity, decreaseQuantity, removeFromCart } =
    useCart();
  const navigate = useNavigate();

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />

      <main className="max-w-6xl mx-auto w-full px-4 py-8 flex flex-col lg:flex-row gap-8 flex-1">
        <section className="flex-1">
          <h2 className="text-2xl font-bold mb-6">Your Cart</h2>

          {cartItems.length === 0 ? (
            <p className="text-gray-600">Your cart is empty.</p>
          ) : (
            <>
              <div className="grid grid-cols-3 md:grid-cols-5 gap-4 font-semibold pb-3 text-gray-700 text-sm">
                <span className="col-span-2">Items</span>
                <span className="text-center">Quantity</span>
                <span className="text-right hidden md:block">Price</span>
                <span className="text-center hidden md:block">Remove</span>
              </div>

              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-3 md:grid-cols-5 items-center gap-4 py-4 border-b border border-gray-200 rounded-md mt-3"
                >
                  <div className="col-span-2 flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div>
                      <h3 className="font-medium">{item.name}</h3>
                      <p className="text-sm text-gray-500">{item.weight}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      className="bg-gray-200 p-2 rounded hover:bg-gray-300"
                    >
                      <FaMinus size={12} />
                    </button>
                    <span className="px-2">{item.quantity}</span>
                    <button
                      onClick={() => increaseQuantity(item.id)}
                      className="bg-gray-200 p-2 rounded hover:bg-gray-300"
                    >
                      <FaPlus size={12} />
                    </button>
                  </div>

                  <div className="text-right font-semibold hidden md:block">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>

                  <div className="hidden md:flex justify-center">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              ))}
            </>
          )}
        </section>

        <aside className="w-full lg:w-1/3 bg-gray-50 p-6 rounded shadow-md h-fit ">
          <h3 className="text-xl font-semibold mb-4">Order Summary</h3>

          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex justify-between text-sm text-gray-700 mb-2"
            >
              <span>
                {item.name} x {item.quantity}
              </span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}

          <hr className="my-4" />

          <div className="flex justify-between font-bold text-lg mb-4">
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <button
            onClick={() => navigate("/checkout")}
            className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700 transition"
          >
            Proceed to Checkout
          </button>
        </aside>
      </main>

      <Footer />
    </div>
  );
};

export default Cart;
