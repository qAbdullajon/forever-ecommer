import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";
import ProductItem from "./ProductItem";

const BastSeller = () => {
  const { products } = useContext(ShopContext);
  const [bastSeller, setBastSeller] = useState([]);

  useEffect(() => {
    const bastProducts = products.filter((item) => item.bestseller);
    setBastSeller(bastProducts.slice(0, 5));
  }, []);
  return (
    <div className="my-10">
      <div className="text-center py-8 text-3xl">
        <Title text1={"BAST"} text2={"SELLERS"} />
        <p className="w-3/4 m-auto text-xs ms:text-sm md:text-base text-gray-600">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Eius quae
          vero nihil veniam eum, obcaecati in eaque voluptatum.
        </p>
      </div>

      {/* Rendering Products */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
        {bastSeller.map((item, index) => (
          <ProductItem
            key={index}
            id={item._id}
            image={item.image}
            name={item.name}
            price={item.price}
          />
        ))}
      </div>
    </div>
  );
};

export default BastSeller;
