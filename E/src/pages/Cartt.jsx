import React from "react";
import { useCart } from "../context/CartContext";
import { FaPlus, FaMinus } from "react-icons/fa";

const Cart = () => {
  const { cartItems, increaseQuantity, decreaseQuantity } = useCart();

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="p-6 max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
      <div className="md:col-span-2">
        <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
        {cartItems.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          cartItems.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center border-b py-4"
            >
              <div>
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-sm text-gray-600">
                  ${item.price.toFixed(2)} x {item.quantity} = $
                  {(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  className="bg-gray-200 p-1 rounded"
                  onClick={() => decreaseQuantity(item.id)}
                >
                  <FaMinus size={12} />
                </button>
                <span className="px-2">{item.quantity}</span>
                <button
                  className="bg-gray-200 p-1 rounded"
                  onClick={() => increaseQuantity(item.id)}
                >
                  <FaPlus size={12} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="bg-gray-50 p-4 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
        {cartItems.map((item) => (
          <div key={item.id} className="flex justify-between mb-2 text-sm">
            <span>
              {item.name} x {item.quantity}
            </span>
            <span>${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
        <hr className="my-4" />
        <div className="flex justify-between font-bold text-lg">
          <span>Total:</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <button className="mt-4 w-full bg-black text-white py-2 rounded hover:bg-gray-800">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
