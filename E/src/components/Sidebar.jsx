import React, { useState } from "react";
import {
  FaFire,
  FaBoxOpen,
  FaAppleAlt,
  FaWineBottle,
  FaDog,
} from "react-icons/fa";
import { MdLocalDrink } from "react-icons/md";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";

const categories = [
  {
    name: "Trending",
    icon: <FaFire />,
    subcategories: ["Hot Picks", "Most Ordered"],
  },
  {
    name: "Packages",
    icon: <FaBoxOpen />,
    subcategories: ["Family Packs", "Gift Boxes"],
  },
  {
    name: "Grocery",
    icon: <FaAppleAlt />,
    subcategories: [
      "On Sale Now",
      "Fruits",
      "Vegetables",
      "Cooking Essentials",
      "Frozen Items",
      "House Holds",
    ],
  },
  {
    name: "Alcohol",
    icon: <FaWineBottle />,
    subcategories: ["Beer", "Wine"],
  },
  {
    name: "Beverages",
    icon: <MdLocalDrink />,
    subcategories: ["Soft Drinks", "Energy Drinks"],
  },
  {
    name: "Pet Supplies",
    icon: <FaDog />,
    subcategories: ["Dog Food", "Cat Food"],
  },
];

const Sidebar = ({
  selectedCategory,
  onSelect,
  setShowAll,
  isSidebarOpen,
  setIsSidebarOpen,
}) => {
  const [expanded, setExpanded] = useState({});

  const toggleCategory = (catName) =>
    setExpanded((prev) => ({ ...prev, [catName]: !prev[catName] }));

  return (
    <>
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed md:static top-0 left-0 h-full md:h-auto z-50 bg-white border-r border-gray-200 p-4 w-64 transform transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <h2 className="text-lg font-extrabold mb-4">Categories</h2>
        <ul className="space-y-2">
          {categories.map((cat) => (
            <li key={cat.name}>
              <div
                onClick={() => {
                  if (cat.subcategories) {
                    toggleCategory(cat.name);
                  } else {
                    onSelect(cat.name);
                    setShowAll(false);
                    setIsSidebarOpen(false);
                  }
                }}
                className={`flex justify-between items-center px-3 py-2 rounded hover:bg-gray-100 cursor-pointer ${
                  selectedCategory === cat.name ? "bg-gray-200" : ""
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg text-red-500">{cat.icon}</span>
                  <span className="text-sm font-bold">{cat.name}</span>
                </div>
                {cat.subcategories &&
                  (expanded[cat.name] ? (
                    <IoIosArrowUp className="text-base text-gray-600" />
                  ) : (
                    <IoIosArrowDown className="text-base text-gray-600" />
                  ))}
              </div>

              {cat.subcategories && expanded[cat.name] && (
                <ul className="ml-6 mt-2 space-y-1">
                  {cat.subcategories.map((sub) => (
                    <li
                      key={sub}
                      onClick={() => {
                        onSelect(sub);
                        setShowAll(false);
                        setIsSidebarOpen(false);
                      }}
                      className={`text-sm px-3 py-1 rounded hover:bg-gray-100 cursor-pointer ${
                        selectedCategory === sub
                          ? "bg-gray-200 font-medium"
                          : ""
                      }`}
                    >
                      {sub}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </aside>
    </>
  );
};

export default Sidebar;
