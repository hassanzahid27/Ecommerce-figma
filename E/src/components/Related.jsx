import React from "react";
import ProductCard from "./ProductCard";

const RelatedItems = ({ items }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {items.map((item) => (
        <ProductCard key={item.id} product={item} />
      ))}
    </div>
  );
};

export default RelatedItems;
