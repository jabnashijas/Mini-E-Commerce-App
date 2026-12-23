
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addProduct as addProductThunk } from "../features/productSlice";

import {
  PackagePlus,
  ImagePlus,
  ArrowLeft,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

function AddProduct() {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();

  const imageUrl = watch("image");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [message, setMessage] = useState("");

  const addProduct = async (data) => {
    setMessage("");

    try {
      const newProduct = await dispatch(
        addProductThunk({
          ...data,
          price: Number(data.price),
        })
      ).unwrap();

      setMessage("Product added successfully!");

      reset();

      navigate("/products", {
        state: { newProductId: newProduct._id },
      });

    } catch (error) {
      console.error("Error adding product", error);
      setMessage("Failed to add product!");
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
                <h2 className="text-2xl font-bold">
                  Add New Product
                </h2>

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

          <form
            onSubmit={handleSubmit(addProduct)}
            className="p-6 space-y-5"
          >

            <div>
              <label className="block font-semibold mb-2">
                Product Name
              </label>

              <input
                type="text"
                {...register("name", {
                  required: "Product name is required",
                })}
                placeholder="Enter product name"
                className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-900"
              />

              {errors.name && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              <div>
                <label className="block font-semibold mb-2">
                  Price (₹)
                </label>

                <input
                  type="number"
                  {...register("price", {
                    required: "Price is required",
                  })}
                  placeholder="Enter price"
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-900"
                />

                {errors.price && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.price.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block font-semibold mb-2">
                  Category
                </label>

                <select
                  {...register("category", {
                    required: "Please select a category",
                  })}
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-900"
                >
                  <option value="">Select category</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Fashion">Fashion</option>
                  <option value="Accessories">Accessories</option>
                  <option value="Home">Home</option>
                </select>

                {errors.category && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.category.message}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-2">
                Product Image URL
              </label>

              <div className="flex items-center gap-2 border border-gray-300 rounded-lg p-3">
                <ImagePlus className="text-gray-500" size={22} />

                <input
                  type="url"
                  {...register("image", {
                    required: "Image URL is required",
                  })}
                  placeholder="Enter image URL"
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-900"
                />
              </div>

              {imageUrl && (
                <div className="mt-4">
                  <p className="text-sm font-medium mb-2">
                    Image Preview:
                  </p>

                  <img
                    src={imageUrl}
                    alt="Product Preview"
                    className="w-40 h-40 object-cover rounded-lg border"
                  />
                </div>
              )}

              {errors.image && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.image.message}
                </p>
              )}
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
