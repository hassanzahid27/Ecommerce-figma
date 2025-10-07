import React from "react";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white text-gray-700   mt-10">
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h2 className="text-2xl font-bold text-red-600 mb-2">BELLHOPT</h2>
          <p className="text-sm text-gray-500">
            Our food delivery service for short-term rentals helps stock your
            fridge with fresh, locally sourced groceries before you arrive.
            Browse our selection online and enjoy the convenience of having a
            full fridge waiting when you arrive, so you can focus on enjoying
            your trip.
          </p>
        </div>

        <div className="ml-56">
          <h3 className="text-lg font-semibold mb-4">Links</h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:underline">
                Become a Partner
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Rentals
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                My Cart
              </a>
            </li>
          </ul>
        </div>

        <div className="ml-60">
          <h3 className="text-lg font-semibold mb-4">Help</h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:underline">
                Contact Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Payments
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="py-4">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm">© 2023 Bellhopt LLC. All rights reserved</p>

          <div className="flex items-center gap-3 mt-3 md:mt-0">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeNy4CtwdQs6-sTC_4qAgABjC3OTNBPSmfPw&s"
              alt="Visa"
              className="h-10"
            />
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRB4riVslIQW2n3UPr3v1I1gfU2n9XlJv7MHQ&s"
              alt="MasterCard"
              className="h-10"
            />
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNRjYazlAuo7mTgWieaXM4KzkZzg1PnurhDQ&s"
              alt="ApplePay"
              className="h-10"
            />
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjbDxIOzLXSBk8M4DH4OpNy42696s1A2d3tg&s"
              alt="Amex"
              className="h-13"
            />
          </div>

          <div className="flex gap-3 mt-3 md:mt-0 text-red-500">
            <FaFacebook className="text-xl cursor-pointer" />
            <FaLinkedin className="text-xl cursor-pointer" />
            <FaInstagram className="text-xl cursor-pointer" />
            <FaTwitter className="text-xl cursor-pointer" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
