import { useParams } from "react-router-dom";
import products from "../utilities/product";
import { useCart } from "../context/CartContext";
import { toast } from "react-hot-toast";
import StarRating from "../components/StarRating";


const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return <h1 className="text-center mt-20">Product not found</h1>;
  }

  return (
    <div className="bg-orange-100 min-h-screen px-20 py-24">
      <div className="bg-white p-10 rounded-lg shadow-lg flex gap-10">

        {/* Image */}
     <div className="w-96 h-96 overflow-hidden rounded-lg group">
  <img
    src={product.image}
    alt={product.productName}
    className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-125 cursor-zoom-in"
  />
</div>


        {/* Info */}
        <div>
          <h1 className="text-3xl font-bold text-red-700">
            {product.productName}
          </h1>

           <p className="mt-1 text-gray-600 ">
    Brand: <span className="font-semibold text-xl">{product.brand}</span>
  </p>
   <div className="flex items-center gap-3 mt-2">
    <StarRating rating={product.rating} />
    <span className="text-sm font-bold text-gray-600">
      {product.rating} ({product.reviewsCount} reviews)
    </span>
  </div>

  <p className="mt-4 text-gray-700 leading-relaxed">
    {product.description}
  </p>

  {/* Features */}
  <ul className="mt-4 list-disc pl-5 text-gray-600">
    {product.features.map((feature, index) => (
      <li key={index}>{feature}</li>
    ))}
  </ul>

          {/* Price */}
          <div className="mt-6">
            {product.discount > 0 ? (
              <div className="flex items-center gap-4">
                <p className="text-2xl font-bold text-green-600">
                  ₹{Math.round(
                    product.price -
                    (product.price * product.discount) / 100
                  )}
                </p>
                <p className="line-through text-gray-500">
                  ₹{product.price}
                </p>
                <p className="text-green-700 font-semibold">
                  {product.discount}% OFF
                </p>
              </div>
            ) : (
              <p className="text-2xl font-bold text-red-600">
                ₹{product.price}
              </p>
            )}
          </div>

          {/* Buttons */}
          <div className="mt-8 flex gap-4">
            <button
              onClick={() => {addToCart(product);
                    toast.success("Added to cart!");}}
              className="bg-red-500 text-white px-6 py-3 rounded-md hover:bg-red-600 active:scale-95"
            >
              Add to Cart
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
