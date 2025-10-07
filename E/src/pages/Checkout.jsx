import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import Header from "../components/Header";
import Footer from "../components/Footer";

const CheckoutForm = () => {
  const { cartItems } = useCart();

  const [isAddressConfirmed, setIsAddressConfirmed] = useState(false);
  const [additionalEmails, setAdditionalEmails] = useState([]);
  const [newEmail, setNewEmail] = useState("");
  const [arrivalDate, setArrivalDate] = useState("");
  const [arrivalTime, setArrivalTime] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const handleAddEmail = () => {
    const trimmed = newEmail.trim();
    if (trimmed && !additionalEmails.includes(trimmed)) {
      setAdditionalEmails([...additionalEmails, trimmed]);
      setNewEmail("");
    }
  };

  const handleRemoveEmail = (emailToRemove) => {
    setAdditionalEmails(
      additionalEmails.filter((email) => email !== emailToRemove)
    );
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />

      <div className="max-w-6xl mx-auto w-full px-4 py-8 flex flex-col lg:flex-row gap-8 flex-grow">
        <div className="flex-1 bg-white p-6 rounded shadow-md">
          <h1 className="text-2xl font-bold mb-6">Checkout</h1>

          <div className="mb-8 ">
            <h2 className="text-lg font-semibold mb-4">
              Expected Time of Arrival
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-1 text-gray-600">Date</label>
                <input
                  type="date"
                  value={arrivalDate}
                  onChange={(e) => setArrivalDate(e.target.value)}
                  className="w-full border rounded px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm mb-1 text-gray-600">Time</label>
                <input
                  type="time"
                  value={arrivalTime}
                  onChange={(e) => setArrivalTime(e.target.value)}
                  className="w-full border rounded px-3 py-2"
                />
              </div>
            </div>
          </div>

          <hr className="my-6 border-t" />

          <div className="mb-8">
            <h2 className="text-lg font-semibold mb-4">Contact Information</h2>
            <label className="block text-sm text-gray-600 mb-1">Phone</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+123"
              className="w-full border rounded px-3 py-2"
            />
          </div>

          <hr className="my-6 border-t" />

          <div className="mb-8">
            <h2 className="text-lg font-semibold mb-4">Delivery Address</h2>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              rows={3}
              placeholder="Enter full address"
              className="w-full border rounded px-3 py-2 mb-2"
            ></textarea>
            <div className="flex items-start">
              <input
                type="checkbox"
                id="address-confirmed"
                checked={isAddressConfirmed}
                onChange={() => setIsAddressConfirmed(!isAddressConfirmed)}
                className="mt-1 mr-2"
              />
              <label htmlFor="address-confirmed" className="text-gray-700">
                I've confirmed the above address
              </label>
            </div>
          </div>

          <hr className="my-6 border-t" />

          <div>
            <h2 className="text-lg font-semibold mb-4">
              Split total bill (Optional)
            </h2>
            <p className="mb-2">+ Add additional email</p>

            <div className="flex mb-4">
              <input
                type="email"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="Enter email"
                className="flex-1 border border-gray-300 rounded-l px-3 py-2"
              />
              <button
                onClick={handleAddEmail}
                className="bg-blue-500 text-white px-4 py-2 rounded-r hover:bg-blue-600"
              >
                Add
              </button>
            </div>

            {additionalEmails.length === 0 ? (
              <p className="text-gray-500">No additional email added yet</p>
            ) : (
              <ul className="space-y-2">
                {additionalEmails.map((email) => (
                  <li
                    key={email}
                    className="flex justify-between items-center bg-gray-100 p-2 rounded"
                  >
                    <span>{email}</span>
                    <button
                      onClick={() => handleRemoveEmail(email)}
                      className="text-red-500 hover:text-red-700"
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="w-full lg:w-1/3 bg-gray-50 p-6 rounded shadow-md h-fit">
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

          <div className="flex justify-between font-bold text-lg">
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <button className="mt-6 w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition">
            Place Order
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CheckoutForm;
