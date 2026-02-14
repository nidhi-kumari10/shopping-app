
import { MoveRight } from "lucide-react";
import products from "../utilities/product";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { toast } from "react-hot-toast";



const Products = () => {
  const { addToCart } = useCart();

  return (
    <div className="bg-orange-100 h-full min-h-screen pb-30">
      <div className="pt-25 pl-20 pr-20">
        <h1 className="text-center text-xl font-bold text-red-700">
          Men's Collection
        </h1>
        <div className="flex overflow-hidden overflow-x-scroll no-scrollbar">
          {products
            .filter((products) => products.tag === "men")
            .slice(0, 7)
            .map((product) => {
              return (
                <div
                  key={product.id}
                  className="border-2 border-orange-300 m-5 p-2 bg-white rounded-lg shadow-lg w-55 flex-shrink-0 "
                >
                  <Link to={`/product/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.productName}
                    className="w-48 h-48 mx-auto"
                  />
                  <h2 className="text-center font-semibold mt-2">
                    {product.productName}
                  </h2>
                  {product.discount > 0 ? (
                    <div className="flex justify-center items-center gap-2">
                      <p className="text-green-600 font-bold">
                        ₹
                        {Math.round(
                          product.price -
                            (product.price * product.discount) / 100,
                        )}
                      </p>

                      <p className="text-red-500 line-through text-sm">
                        ₹{product.price}
                      </p>

                      <p className="text-green-700 text-xs font-semibold">
                        {product.discount}% OFF
                      </p>
                    </div>
                  ) : (
                    <p className="text-center text-green-600 font-bold">
                      ₹{product.price}
                    </p>
                  )}</Link>

                  <button
  onClick={() => {addToCart(product);
       toast.success("Added to cart!");}}
  className="w-full bg-red-500 text-white py-2 rounded-md active:scale-95 mt-3"
>
  Add to Cart
</button>

                </div>
              );
            })}
            <Link to="/men" className=" text-red-500 font-bold border text-center p-2 border-red-500 mt-35 h-20 w-20 rounded-md mx-auto block active:scale-95">
          View All Products <MoveRight color="#f53838" className="ml-6"/>
        </Link>
        </div>
      </div>

      <div className="pl-20 pr-20 pt-10 bg-orange-100 ">
        <h1 className="text-center text-xl font-bold text-red-700">
          Women's Collection
        </h1>
        <div className="flex overflow-hidden overflow-x-scroll no-scrollbar">
          {products
            .filter((products) => products.tag === "women")
            .slice(0, 7)
            .map((product) => {
              return (
                <div
                  key={product.id}
                  className="border-2 border-orange-300 m-5 p-2 bg-white rounded-lg shadow-lg w-55 flex-shrink-0 "
                >
                  <Link to={`/product/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.productName}
                    className="w-48 h-48 mx-auto"
                  />
                  <h2 className="text-center font-semibold mt-2">
                    {product.productName}
                  </h2>
                  {product.discount > 0 ? (
                    <div className="flex justify-center items-center gap-2">
                      <p className="text-green-600 font-bold">
                        ₹
                        {Math.round(
                          product.price -
                            (product.price * product.discount) / 100,
                        )}
                      </p>

                      <p className="text-red-500 line-through text-sm">
                        ₹{product.price}
                      </p>

                      <p className="text-green-700 text-xs font-semibold">
                        {product.discount}% OFF
                      </p>
                    </div>
                  ) : (
                    <p className="text-center text-red-600 font-bold">
                      ₹{product.price}
                    </p>
                  )}</Link>
                 <button
  onClick={() => {addToCart(product);
       toast.success("Added to cart!");}}
  className="w-full bg-red-500 text-white py-2 rounded-md active:scale-95 mt-3"
>
  Add to Cart
</button>

                </div>
              );
            })}
               <Link to="/women" className=" text-red-500 font-bold border text-center p-2 border-red-500 mt-35 h-20 w-20 rounded-md mx-auto block active:scale-95">
          View All Products <MoveRight color="#f53838" className="ml-6"/>
        </Link>
        </div>
      </div>

      <div className="pl-20 pr-20 pt-10 bg-orange-100 ">
        <h1 className="text-center text-xl font-bold text-red-700">
          Kids' Collection
        </h1>
        <div className="flex overflow-hidden overflow-x-scroll no-scrollbar">
          {products
            .filter((products) => products.tag === "kids")
            .slice(0,7)
            .map((product) => {
              return (
                <div
                  key={product.id}
                  className="border-2 border-orange-300 m-5 p-2 bg-white rounded-lg shadow-lg w-55 flex-shrink-0 "
                >
                  <Link to={`/product/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.productName}
                    className="w-48 h-48 mx-auto"
                  />
                  <h2 className="text-center font-semibold mt-2">
                    {product.productName}
                  </h2>
                  {product.discount > 0 ? (
                    <div className="flex justify-center items-center gap-2">
                      <p className="text-green-600 font-bold">
                        ₹
                        {Math.round(
                          product.price -
                            (product.price * product.discount) / 100,
                        )}
                      </p>

                      <p className="text-red-500 line-through text-sm">
                        ₹{product.price}
                      </p>

                      <p className="text-green-700 text-xs font-semibold">
                        {product.discount}% OFF
                      </p>
                    </div>
                  ) : (
                    <p className="text-center text-red-600 font-bold">
                      ₹{product.price}
                    </p>
                  )}</Link>
                 <button
  onClick={() => {addToCart(product);
       toast.success("Added to cart!");}}
  className="w-full bg-red-500 text-white py-2 rounded-md active:scale-95 mt-3"
>
  Add to Cart
</button>

                </div>
              );
            })}
                <Link to="/kids" className=" text-red-500 font-bold border text-center p-2 border-red-500 mt-35 h-20 w-20 rounded-md mx-auto block active:scale-95">
          View All Products <MoveRight color="#f53838" className="ml-6"/>
        </Link>
        </div>
      </div>

      <div className="pl-15 pr-15 pt-10 bg-orange-100 ">
        <h1 className="text-center text-xl font-bold text-red-700">
          Accessories
        </h1>
        <div className="flex overflow-hidden overflow-x-scroll no-scrollbar">
          {products
            .filter((products) => products.productCategory === "Accessories")
            .slice(0, 7)
            .map((product) => {
              return (
                <div
                  key={product.id}
                  className="border-2 border-orange-300 m-5 p-2 bg-white rounded-lg shadow-lg w-55 flex-shrink-0 "
                ><Link to={`/product/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.productName}
                    className="w-48 h-48 mx-auto"
                  />
                  <h2 className="text-center font-semibold mt-2">
                    {product.productName}
                  </h2>
                  {product.discount > 0 ? (
                    <div className="flex justify-center items-center gap-2">
                      <p className="text-green-600 font-bold">
                        ₹
                        {Math.round(
                          product.price -
                            (product.price * product.discount) / 100,
                        )}
                      </p>

                      <p className="text-red-500 line-through text-sm">
                        ₹{product.price}
                      </p>

                      <p className="text-green-700 text-xs font-semibold">
                        {product.discount}% OFF
                      </p>
                    </div>
                  ) : (
                    <p className="text-center text-red-600 font-bold">
                      ₹{product.price}
                    </p>
                  )}</Link>
                <button
  onClick={() => {addToCart(product);
      toast.success("Added to cart!");}}
  className="w-full bg-red-500 text-white py-2 rounded-md active:scale-95 mt-3"
>
  Add to Cart
</button>

                </div>
              );
            })}
   <Link to="/accessories" className=" text-red-500 font-bold border text-center p-2 border-red-500 mt-35 h-20 w-20 rounded-md mx-auto block active:scale-95">
          View All Products <MoveRight color="#f53838" className="ml-6"/>
        </Link>
        </div>
       
      </div>
     
      <div className="pl-15 pr-15 pt-10 bg-orange-100 ">
        <h1 className="text-center text-xl font-bold text-red-700">
          Beauty
        </h1>
        <div className="flex overflow-hidden overflow-x-scroll no-scrollbar">
          {products
            .filter((products) => products.productCategory === "Beauty")
            .slice(0, 7)
            .map((product) => {
              return (
                <div
                  key={product.id}
                  className="border-2 border-orange-300 m-5 p-2 bg-white rounded-lg shadow-lg w-55 flex-shrink-0 "
                >
                  <Link to={`/product/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.productName}
                    className="w-48 h-48 mx-auto"
                  />
                  <h2 className="text-center font-semibold mt-2">
                    {product.productName}
                  </h2>
                  {product.discount > 0 ? (
                    <div className="flex justify-center items-center gap-2">
                      <p className="text-green-600 font-bold">
                        ₹
                        {Math.round(
                          product.price -
                            (product.price * product.discount) / 100,
                        )}
                      </p>

                      <p className="text-red-500 line-through text-sm">
                        ₹{product.price}
                      </p>

                      <p className="text-green-700 text-xs font-semibold">
                        {product.discount}% OFF
                      </p>
                    </div>
                  ) : (
                    <p className="text-center text-red-600 font-bold">
                      ₹{product.price}
                    </p>
                  )}</Link>
                <button
  onClick={() => {addToCart(product);
     toast.success("Added to cart!");}}
  className="w-full bg-red-500 text-white py-2 rounded-md active:scale-95 mt-3"
>
  Add to Cart
</button>

                </div>
              );
            })}
   <Link to="/beauty" className=" text-red-500 font-bold border text-center p-2 border-red-500 mt-35 h-20 w-20 rounded-md mx-auto block active:scale-95">
          View All Products <MoveRight color="#f53838" className="ml-6"/>
        </Link>
        </div>
       
      </div>
    </div>
  );
};

export default Products;
