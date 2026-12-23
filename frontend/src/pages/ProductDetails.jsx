
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { ArrowLeft, ShoppingCart, Package, ShieldCheck } from "lucide-react";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/products/${id}`
      );

      setProduct(response.data);
    };

    fetchProduct();
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-lg text-gray-500 animate-pulse">
          Loading product...
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-10 px-4">
      <div className="max-w-6xl mx-auto">

        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-blue-950 font-medium hover:text-orange-500 transition mb-8"
        >
          <ArrowLeft size={18} />
          Back to Products
        </Link>

        <div className="bg-white rounded-2xl shadow-md overflow-hidden grid md:grid-cols-2 gap-8 p-6 md:p-10">

          {/* Product Image */}
          <div className="bg-gray-50 rounded-xl flex items-center justify-center p-5">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-80 md:h-[450px] object-contain rounded-lg"
            />
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">

            <span className="bg-blue-50 text-blue-950 text-sm font-semibold px-4 py-2 rounded-full w-fit">
              {product.category}
            </span>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-5">
              {product.name}
            </h1>

            <p className="text-gray-500 leading-relaxed mt-5">
              {product.description || "Explore this product and enjoy a great shopping experience with MiniShop."}
            </p>

            <div className="border-t border-gray-200 my-6"></div>

            <p className="text-sm text-gray-500 font-medium">
              Price
            </p>

            <p className="text-4xl font-bold text-blue-950 mt-2">
              ₹{product.price}
            </p>

            <button
              className="mt-8 flex items-center justify-center gap-3 bg-blue-950 text-white py-4 rounded-xl font-semibold hover:bg-orange-500 transition duration-300"
            >
              <ShoppingCart size={20} />
              Add to Cart
            </button>

            <div className="flex flex-col gap-3 mt-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Package size={18} className="text-blue-950" />
                Quality Products
              </div>

              <div className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-blue-950" />
                Secure Shopping
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
