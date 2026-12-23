
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/productSlice";
import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import {
  useOutletContext,
  useLocation,
  useNavigate,
} from "react-router-dom";

function Products() {
  const dispatch = useDispatch();

  // Get Redux state
  const { products, loading, error } = useSelector(
    (state) => state.products
  );

  const [currentPage, setCurrentPage] = useState(1);
  const [highlightId, setHighlightId] = useState(null);

  const productsPerPage = 6;

  const { search, category, sort } = useOutletContext();

  const location = useLocation();
  const navigate = useNavigate();

  // Receive new product ID
  const newProductId = location.state?.newProductId;

  // Highlight new product for 5 seconds
  useEffect(() => {
    if (newProductId) {
      setHighlightId(newProductId);

      const timer = setTimeout(() => {
        setHighlightId(null);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [newProductId]);

  // Fetch Products using Redux
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  // Search and Filter
  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === "" ||
        product.category.toLowerCase() === category.toLowerCase())
  );

  // Sorting
  const sortedProducts = [...filteredProducts];

  if (sort === "low-high") {
    sortedProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "high-low") {
    sortedProducts.sort((a, b) => b.price - a.price);
  }

  // Find newly added product page
  const productIndex = sortedProducts.findIndex(
    (product) => product._id === highlightId
  );

  const newProductPage =
    productIndex !== -1
      ? Math.ceil((productIndex + 1) / productsPerPage)
      : null;

  // Pagination
  const totalPages = Math.ceil(
    sortedProducts.length / productsPerPage
  );

  const page =
    newProductPage !== null
      ? newProductPage
      : Math.min(currentPage, totalPages || 1);

  const startIndex = (page - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;

  const currentProducts = sortedProducts.slice(
    startIndex,
    endIndex
  );

  // Display Products
  const renderProductsList = currentProducts.map((product) => (
    <ProductCard
      key={product._id}
      product={product}
      isNew={product._id === highlightId}
    />
  ));

  // Loading UI
  if (loading) {
    return (
      <p className="text-center mt-10 text-gray-500">
        Loading products...
      </p>
    );
  }

  // Error UI
  if (error) {
    return (
      <p className="text-center mt-10 text-red-500">
        {error}
      </p>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen p-6">
      <h2 className="text-3xl font-bold text-blue-950 mb-6">
        Our Products
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {currentProducts.length === 0 ? (
          <p className="col-span-full text-center text-gray-500 py-12">
            No products found.
          </p>
        ) : (
          renderProductsList
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-3 mt-8 mb-6">
          {Array.from({ length: totalPages }, (_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentPage(index + 1);
                setHighlightId(null);

                navigate("/products", {
                  replace: true,
                  state: null,
                });
              }}
              className={`px-5 py-2 rounded-lg font-medium transition ${
                page === index + 1
                  ? "bg-blue-950 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-blue-100"
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default Products;
