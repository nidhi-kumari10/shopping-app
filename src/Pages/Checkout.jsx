import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useState } from "react";

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, clearCart } = useCart();

  const [paymentMethod, setPaymentMethod] = useState("");
  const [shipping, setShipping] = useState({
    name: "",
    phone: "",
    address: "",
  });

  const totalAmount = cartItems.reduce((total, item) => {
    const price =
      item.discount > 0
        ? Math.round(item.price - (item.price * item.discount) / 100)
        : item.price;
    return total + price * (item.quantity || 1);
  }, 0);

  const handlePlaceOrder = () => {
    if (!shipping.name || !shipping.phone || !shipping.address) {
      toast.error("Please fill shipping details");
      return;
    }

    if (!paymentMethod) {
      toast.error("Please select a payment method");
      return;
    }

    toast.success("Order placed successfully 🎉");
    clearCart();
    navigate("/order-success");
  };

  return (
    <div className="bg-orange-100 min-h-screen w-full flex items-center justify-center">
      <div className="p-4 bg-orange-50 h-[80%] w-[70%] mt-16 rounded-lg shadow-lg flex gap-8">

        {/* LEFT: SHIPPING + PAYMENT */}
        <div className="bg-white w-[70%] h-full rounded-lg shadow-lg">
          <div className="p-4">
            <h1 className="text-red-700 font-bold text-xl border-b border-gray-300 pb-2">
              Shipping Information
            </h1>

            <label className="block mt-3">Name</label>
            <input
              className="w-[80%] border border-gray-300 p-2 rounded outline-none"
              placeholder="Enter your name"
              value={shipping.name}
              onChange={(e) =>
                setShipping({ ...shipping, name: e.target.value })
              }
            />

            <label className="block mt-3">Phone</label>
            <input
              className="w-[80%] border-gray-300 border p-2 rounded outline-none"
              placeholder="Enter phone number"
              value={shipping.phone}
              onChange={(e) =>
                setShipping({ ...shipping, phone: e.target.value })
              }
            />

            <label className="block mt-3">Address</label>
            <input
              className="w-[80%] border p-2 rounded border-gray-300 outline-none"
              placeholder="Enter address"
              value={shipping.address}
              onChange={(e) =>
                setShipping({ ...shipping, address: e.target.value })
              }
            />

            <h1 className="text-red-700 font-bold text-xl border-b border-gray-300 pt-6 pb-2">
              Payment Method
            </h1>

            <div className="mt-4 space-y-2">
              <label className="block">
                <input
                  type="radio"
                  name="payment"
                  onChange={() => setPaymentMethod("Card")}
                />{" "}
                Credit / Debit Card
              </label>

              <label className="block">
                <input
                  type="radio"
                  name="payment"
                  onChange={() => setPaymentMethod("UPI")}
                />{" "}
                UPI
              </label>

              <label className="block">
                <input
                  type="radio"
                  name="payment"
                  onChange={() => setPaymentMethod("COD")}
                />{" "}
                Cash on Delivery
              </label>
            </div>
          </div>
        </div>

        {/* RIGHT: ORDER SUMMARY */}
        <div className="bg-white w-[30%] rounded-lg shadow-lg flex flex-col">
          <h1 className="text-red-700 font-bold text-xl p-4 border-b border-gray-300">
            Order Summary
          </h1>

          <div className="p-4 space-y-3 flex-1 overflow-auto">
            {cartItems.map((item) => {
              const price =
                item.discount > 0
                  ? Math.round(
                      item.price - (item.price * item.discount) / 100
                    )
                  : item.price;

              return (
                <div key={item.id} className="flex justify-between text-sm">
                  <div>
                    <p className="font-semibold">{item.productName}</p>
                    <p className="text-gray-500">
                      Qty: {item.quantity || 1}
                    </p>
                  </div>
                  <p className="font-semibold">
                    ₹{price * (item.quantity || 1)}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="p-4 border-t border-gray-300">
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>₹{totalAmount}</span>
            </div>

            <button
              disabled={cartItems.length === 0}
              onClick={handlePlaceOrder}
              className="w-full bg-green-600 text-white py-3 rounded-md mt-4 hover:bg-green-700 disabled:opacity-50 active:scale-95"
            >
              Place Order
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Checkout;
