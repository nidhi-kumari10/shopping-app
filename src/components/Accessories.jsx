import React from 'react'
import products from "../utilities/product";
import { useCart } from "../context/CartContext";
import { toast } from "react-hot-toast";
import { Link } from "react-router-dom";

const Accessories = () => {
  const { addToCart } = useCart();
    const accessoriesProducts = products.filter(p => p.productCategory === 'Accessories');
  return (
    <div className="bg-orange-100 h-full min-h-screen pb-30">
      <div className="pl-20 pr-20 pt-30">
        {/* Heading */}
        <h1 className="text-center text-2xl font-bold text-red-700 mb-8">
          Accessories
        </h1>

        {/* FLEX WRAP CONTAINER */}
        <div className="flex flex-wrap justify-center gap-6 ">
          {accessoriesProducts
            .map(product => (
              <div
                key={product.id}
                className="border-2 border-orange-300 p-4 bg-white rounded-lg shadow-lg "
              >
                <Link to={`/product/${product.id}`}>
                <img
                  src={product.image}
                  alt={product.productName}
                  className="w-48 h-48 mx-auto object-cover"
                />

                <h2 className="text-center font-semibold mt-2">
                  {product.productName}
                </h2>

                {product.discount > 0 ? (
                  <div className="flex justify-center items-center gap-2 mt-1">
                    <p className="text-green-600 font-bold">
                      ₹
                      {Math.round(
                        product.price -
                          (product.price * product.discount) / 100
                      )}
                    </p>
                    <p className="line-through text-red-500 text-sm">
                      ₹{product.price}
                    </p>
                    <p className="text-green-700 text-xs font-semibold">
                      {product.discount}% OFF
                    </p>
                  </div>
                ) : (
                  <p className="text-center text-red-600 font-bold mt-1">
                    ₹{product.price}
                  </p>
                )}</Link>

              <button
  onClick={() => {
    addToCart(product);
    toast.success("Added to cart!");
  }}
  className="w-full bg-red-500 text-white py-2 rounded-md active:scale-95 mt-3"
>
  Add to Cart
</button>

              </div>
            ))}
        </div>
      </div>
    </div>
  )
}

export default Accessories
