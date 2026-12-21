import { NavLink } from "react-router-dom";
import { Plus, Search, ShoppingBag } from "lucide-react";

function Header({ search, setSearch, category, setCategory,sort,setSort }) {
  return (
    <header className="bg-blue-950 text-white shadow-md px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShoppingBag size={28} className="text-sky-400" />
          <h1 className="text-2xl font-bold tracking-wide">MiniShop</h1>
        </div>

        <nav className="flex items-center gap-4">
          <NavLink
            to="/products"
            className={({ isActive }) =>
              `px-4 py-2 rounded-lg font-medium transition ${
                isActive
                  ? "bg-white text-blue-950"
                  : "text-white hover:bg-blue-800"
              }`
            }
          >
            Products
          </NavLink>

          <NavLink
            to="/add-product"
            className={({ isActive }) =>
              `flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition ${
                isActive
                  ? "bg-sky-500 text-white"
                  : "bg-white text-blue-950 hover:bg-sky-100"
              }`
            }
          >
            <Plus size={18} />
            Add Product
          </NavLink>
        </nav>
      </div>

      <div className="mt-5 flex flex-col md:flex-row gap-3">
        <div className="flex items-center gap-2 bg-white rounded-lg px-4 py-2 flex-1">
          <Search size={18} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full outline-none text-gray-800"
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="bg-white text-gray-800 rounded-lg px-4 py-2 outline-none cursor-pointer"
        >
          <option value="">All Categories</option>
          <option value="electronics">Electronics</option>
          <option value="fashion">Fashion</option>
          <option value="accessories">Accessories</option>
          <option value="home">Home</option>
        </select>

        <select value={sort}
          onChange={(e) => setSort(e.target.value)}
           className="bg-white text-gray-800 rounded-lg px-4 py-2 outline-none cursor-pointer">
          <option value="">Sort By</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
         
        </select>
      </div>
    </header>
  );
}

export default Header;
