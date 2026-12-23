import { Link } from "react-router-dom";
function ProductCard({ product, isNew }) {
  return (
    <div
      className={`border rounded-xl p-4 shadow-sm hover:shadow-lg transition duration-300 flex flex-col ${
        isNew
          ? "bg-yellow-100 border-2 border-yellow-500"
          : "bg-white border-gray-200"
      }`}
    >
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover rounded-lg mb-3 hover:scale-105 transition duration-300"
      />
      <div className="mt-2">
        <h2 className="font-semibold text-lg text-gray-800 truncate">
          {product.name}
        </h2>
        {isNew && (
          <span className="text-xs bg-yellow-300 text-yellow-900 px-2 py-1 rounded-full mt-2 inline-block">
            Newly Added!
          </span>
        )}

        <p className="text-sm text-blue-700 bg-blue-50 inline-block px-3 py-1 rounded-full mt-1">
          {product.category}
        </p>
        <p className="text-xl font-bold text-blue-950 mt-3">₹{product.price}</p>
        <Link
          to={`/products/${product._id}`}
          className="block text-center border border-blue-950 text-blue-950 px-4 py-2.5 rounded-lg mt-3 w-full font-medium hover:bg-blue-50 transition duration-300"
        >
          View Details
        </Link>
        <button className="bg-blue-950 text-white px-4 py-2.5 rounded-lg mt-3 w-full font-medium hover:bg-orange-500 transition duration-300">
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
