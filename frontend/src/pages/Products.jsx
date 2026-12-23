import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import axios from "axios";
import { useOutletContext, useLocation, useNavigate } from "react-router-dom";

function Products() {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const productsPerPage = 6;

  const { search, category, sort } = useOutletContext();

  const location = useLocation();
  const navigate = useNavigate();

  const newProductId = location.state?.newProductId;


  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/products`,
        );

        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Search and Filter
  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === "" ||
        product.category.toLowerCase() === category.toLowerCase()),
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
    (product) => product._id === newProductId,
  );

  const newProductPage =
    productIndex !== -1
      ? Math.ceil((productIndex + 1) / productsPerPage)
      : null;

  // Pagination
  const totalPages = Math.ceil(sortedProducts.length / productsPerPage);

  const page =
    newProductPage !== null
      ? newProductPage
      : Math.min(currentPage, totalPages || 1);

  const startIndex = (page - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;

  const currentProducts = sortedProducts.slice(startIndex, endIndex);

  const renderProductsList = currentProducts.map((product) => (
    <ProductCard key={product._id} product={product} />
  ));

  return (
    <div className="bg-slate-50 min-h-screen p-6">
      <h2 className="text-3xl font-bold text-blue-950 mb-6">Our Products</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {loading ? (
          <p className="col-span-full text-center text-gray-500 py-12">
            Loading products...
          </p>
        ) : currentProducts.length === 0 ? (
          <p className="col-span-full text-center text-gray-500 py-12">
            No products found.
          </p>
        ) : (
          renderProductsList
        )}
      </div>

      {!loading && totalPages > 1 && (
        <div className="flex justify-center items-center gap-3 mt-8 mb-6">
          {Array.from({ length: totalPages }, (_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentPage(index + 1);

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
