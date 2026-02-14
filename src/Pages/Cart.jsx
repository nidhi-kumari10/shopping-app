import React from "react";
import { useCart } from "../context/CartContext";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";


const Cart = () => {
  const { cartItems, removeFromCart } = useCart();
  const navigate = useNavigate();

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + Math.round((item.price - (item.price * item.discount / 100)) * item.quantity),
    0
  );

  return (
    <div className="bg-orange-100 min-h-screen px-20 py-24">
      <h1 className="text-3xl font-bold mb-8 text-red-700 text-center">
        Your Cart
      </h1>

      {cartItems.length === 0 ? (
        <p className="text-center text-lg text-gray-600">
          Your cart is empty 🛒
        </p>
      ) : (
        <div className="space-y-6">
          {/* Cart Items */}
          {cartItems.map(item => (
            <div
              key={item.id}
              className="flex items-center justify-between bg-white p-4 rounded-lg shadow"
            >
              {/* Left */}
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.productName}
                  className="w-20 h-20 object-cover rounded"
                />

                <div>
                  <h2 className="font-semibold text-lg">
                    {item.productName}
                  </h2>
                  <p className="text-sm text-gray-600">
                    ₹{item.price} × {item.quantity}
                  </p>
                </div>
              </div>

              {/* Right */}
              <div className="flex items-center gap-6">
              
                
                <p className="font-bold text-green-600">
                  ₹{Math.round((item.price - (item.price * item.discount / 100)) * item.quantity)}
                </p>
             
                <p className="text-xs text-gray-500">
                  {item.discount > 0 ? `${item.discount}% OFF` : "No discount"}
                </p>



                <button
                  onClick={() =>{ removeFromCart(item.id);
                     toast.error("Removed from cart!");
                  }}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 cursor-pointer"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          {/* Total Section */}
          <div className="flex justify-between items-center bg-white p-6 rounded-lg shadow mt-10">
            <h2 className="text-xl font-bold">Total</h2>
            <p className="text-2xl font-bold text-green-700">
              ₹{totalAmount}
            </p>
          </div>

          {/* Checkout Button */}
          <div className="text-center">
           <button
  onClick={() => navigate("/checkout")}
  disabled={cartItems.length === 0}
  className="bg-red-500 text-white px-6 py-3 rounded-md mt-6 disabled:opacity-50 active:scale-95"
>
  Proceed to Checkout
</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;


