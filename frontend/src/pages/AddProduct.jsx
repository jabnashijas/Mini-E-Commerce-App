import { useState } from "react";
import axios from "axios";
import { PackagePlus, ImagePlus, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

function AddProduct() {
  const navigate =useNavigate()
  const [message, setMessage] = useState("");
  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",

    image: "",
  });

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const response = await axios.post((`${import.meta.env.VITE_API_URL}/products`), {
        ...product,
        price: Number(product.price),
      });

      console.log(response.data);
      setMessage("Product added successfully!");

      setProduct({
        name: "",
        price: "",
        category: "",

        image: "",
      });
     navigate("/products", {
  state: { newProductId: response.data._id }
});
    
    } catch (error) {
      console.error("Error adding product", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto">
        <Link
          to="/products"
          className="flex items-center gap-2 text-gray-600 mb-5 hover:text-blue-950"
        >
          <ArrowLeft size={18} />
          Back to Products
        </Link>

        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="bg-blue-950 text-white p-6">
            <div className="flex items-center gap-3">
              <PackagePlus size={28} />
              <div>
                <h2 className="text-2xl font-bold">Add New Product</h2>
                <p className="text-blue-200 text-sm mt-1">
                  Add a new product to your store
                </p>
              </div>
            </div>
          </div>
          {message && (
            <div className="mb-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
              <div className="flex items-center gap-2">
                <span>✓</span>
                <p>{message}</p>
              </div>
            </div>
          )}
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            <div>
              <label className="block font-semibold mb-2">Product Name</label>
              <input
                type="text"
                name="name"
                value={product.name}
                onChange={handleChange}
                placeholder="Enter product name"
                className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-900"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block font-semibold mb-2">Price (₹)</label>
                <input
                  type="number"
                  name="price"
                  value={product.price}
                  onChange={handleChange}
                  placeholder="Enter price"
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-900"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">Category</label>
                <select
                  name="category"
                  value={product.category}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-900"
                  required
                >
                  <option value="">Select category</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Fashion">Fashion</option>
                  <option value="Accessories">Accessories</option>
                  <option value="Home">Home</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-2">
                Product Image URL
              </label>

              <div className="flex items-center gap-2 border border-gray-300 rounded-lg p-3">
                <ImagePlus className="text-gray-500" size={22} />
                <input
                  type="text"
                  name="image"
                  value={product.image}
                  onChange={handleChange}
                  placeholder="Paste image URL here"
                  className="w-full outline-none"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-3">
              <Link
                to="/products"
                className="px-5 py-3 border border-gray-300 rounded-lg hover:bg-gray-100"
              >
                Cancel
              </Link>

              <button
                type="submit"
                className="bg-blue-950 text-white px-6 py-3 rounded-lg hover:bg-blue-900 transition"
              >
                Add Product
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddProduct;
