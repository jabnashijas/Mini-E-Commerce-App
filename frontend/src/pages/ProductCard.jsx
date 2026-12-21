function ProductCard({ product }) {
  return (
 <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-lg transition duration-300 flex flex-col">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover rounded-lg mb-3 hover:scale-105 transition duration-300"
      />
      <div className="mt-2">
        <h2 className="font-semibold text-lg text-gray-800 truncate">
          {product.name}
        </h2>

        <p className="text-sm text-blue-700 bg-blue-50 inline-block px-3 py-1 rounded-full mt-1">
          {product.category}
        </p>
        <p className="text-xl font-bold text-blue-950 mt-3">₹{product.price}</p>

     <button className="bg-blue-950 text-white px-4 py-2.5 rounded-lg mt-3 w-full font-medium hover:bg-orange-500 transition duration-300">
  Add to Cart
</button>
      </div>
    </div>
  );
}

export default ProductCard;
