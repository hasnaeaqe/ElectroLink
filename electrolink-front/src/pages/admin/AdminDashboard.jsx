
import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import axiosInstance from '../../axiosInstance'; 

import {
  Package,
  FolderOpen,
  Plus,
  ArrowUpRight,
  Search,
  Filter,
  Layers,
  Sparkles,
  Laptop,
  ChevronRight,
  RefreshCw,
  AlertCircle,
  Tag,
  Boxes,
  Smartphone,
  Headphones,
  Tv,
} from "lucide-react";

const API_URL = "http://localhost:9090/api";

const categoryColors = [
  {
    icon: Smartphone,
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    border: "border-cyan-400/20",
    glow: "group-hover:shadow-cyan-500/10",
  },
  {
    icon: Laptop,
    color: "text-violet-400",
    bg: "bg-violet-400/10",
    border: "border-violet-400/20",
    glow: "group-hover:shadow-violet-500/10",
  },
  {
    icon: Headphones,
    color: "text-pink-400",
    bg: "bg-pink-400/10",
    border: "border-pink-400/20",
    glow: "group-hover:shadow-pink-500/10",
  },
  {
    icon: Tv,
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    border: "border-amber-400/20",
    glow: "group-hover:shadow-amber-500/10",
  },
];

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Récupération des données depuis Spring Boot
  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [productsResponse, categoriesResponse] =
        await Promise.all([
          axiosInstance.get(`/products`),
          axiosInstance.get(`/categories`),
        ]);

      setProducts(Array.isArray(productsResponse.data)
        ? productsResponse.data
        : []);

      setCategories(Array.isArray(categoriesResponse.data)
        ? categoriesResponse.data
        : []);

    } catch (err) {
      console.error("Dashboard loading error:", err);
      setError(
        "Impossible de charger les données. Vérifiez que le backend est démarré."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Recherche et filtrage
  const filteredProducts = products.filter((product) => {
    const query = searchQuery.toLowerCase().trim();

    const matchesSearch =
      product.name?.toLowerCase().includes(query) ||
      product.brand?.toLowerCase().includes(query);

    const matchesCategory = selectedCategory
      ? String(product.category?.id) === selectedCategory
      : true;

    return matchesSearch && matchesCategory;
  });

  // Statistiques calculées à partir des vraies données
  const categorizedProducts = products.filter(
    (product) => product.category?.id != null
  ).length;

  const categoryPercentage =
    products.length > 0
      ? Math.round((categorizedProducts / products.length) * 100)
      : 0;

  const formatPrice = (price) => {
    const amount = Number(price);

    if (!Number.isFinite(amount)) return "—";

    return new Intl.NumberFormat("fr-MA", {
      style: "currency",
      currency: "MAD",
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const getCategoryCount = (categoryId) =>
    products.filter(
      (product) => product.category?.id === categoryId
    ).length;

  // Chargement
  if (loading) {
    return (
      <div className="min-h-[65vh] flex flex-col items-center justify-center gap-5">
        <div className="relative">
          <div className="w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-400/20 flex items-center justify-center">
            <Package className="w-8 h-8 text-cyan-400 animate-pulse" />
          </div>
          <div className="absolute -inset-2 rounded-3xl border border-cyan-400/20 animate-ping" />
        </div>

        <div className="text-center">
          <p className="text-white font-bold text-lg">
            Preparing your dashboard
          </p>
          <p className="text-gray-500 text-sm mt-1">
            Loading your ElectroLink catalogue...
          </p>
        </div>
      </div>
    );
  }

  // Erreur API
  if (error) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-[#11182B] border border-red-400/20 rounded-3xl p-8 text-center">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-red-400/10 flex items-center justify-center mb-5">
            <AlertCircle className="w-8 h-8 text-red-400" />
          </div>

          <h2 className="text-xl font-bold text-white">
            Something went wrong
          </h2>

          <p className="text-gray-400 text-sm mt-3 leading-relaxed">
            {error}
          </p>

          <button
            onClick={fetchData}
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition"
          >
            <RefreshCw size={17} />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-10">

      {/* WELCOME HEADER */}
      <section className="relative overflow-hidden rounded-3xl border border-[#293956] bg-gradient-to-br from-[#172747] via-[#11182B] to-[#21163D] p-7 md:p-9">

        <div className="absolute -top-20 -right-10 w-72 h-72 rounded-full bg-cyan-400/10 blur-[90px]" />
        <div className="absolute -bottom-24 right-1/3 w-64 h-64 rounded-full bg-violet-500/10 blur-[90px]" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">

          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles size={14} />
              ElectroLink Administration
            </div>

            <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              Welcome back, <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">Admin.</span>
            </h1>

            <p className="text-gray-400 mt-3 max-w-xl leading-relaxed">
              Your catalogue, your categories, your digital space.
              Everything you need to manage ElectroLink in one place.
            </p>
          </div>

          <div className="hidden md:flex w-24 h-24 rounded-3xl bg-white/5 border border-white/10 items-center justify-center shadow-2xl">
            <Boxes className="w-12 h-12 text-cyan-300" />
          </div>

        </div>
      </section>


      {/* STATISTICS */}
      <section>
        <div className="flex items-center gap-3 mb-5">
          <div className="w-1 h-6 rounded-full bg-cyan-400" />
          <h2 className="text-xl font-bold text-white">
            Catalogue Overview
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">

          {/* Products */}
          <div className="group relative overflow-hidden rounded-2xl border border-blue-400/20 bg-gradient-to-br from-[#142849] to-[#11182B] p-6 hover:-translate-y-1 hover:border-blue-400/50 transition-all duration-300">
            <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-blue-500/10 blur-2xl" />

            <div className="relative flex justify-between items-start">
              <div>
                <p className="text-blue-200/70 text-sm font-semibold">
                  Total Products
                </p>
                <h3 className="text-4xl font-extrabold text-white mt-3">
                  {products.length}
                </h3>
                <p className="text-blue-300/70 text-xs mt-3">
                  Products in your catalogue
                </p>
              </div>

              <div className="w-12 h-12 rounded-xl bg-blue-400/15 border border-blue-400/20 flex items-center justify-center">
                <Package className="text-blue-300 w-6 h-6" />
              </div>
            </div>

            <div className="mt-5 h-1 rounded-full bg-blue-950/70 overflow-hidden">
              <div className="h-full w-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full" />
            </div>
          </div>


          {/* Categories */}
          <div className="group relative overflow-hidden rounded-2xl border border-violet-400/20 bg-gradient-to-br from-[#251A43] to-[#11182B] p-6 hover:-translate-y-1 hover:border-violet-400/50 transition-all duration-300">
            <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-violet-500/10 blur-2xl" />

            <div className="relative flex justify-between items-start">
              <div>
                <p className="text-violet-200/70 text-sm font-semibold">
                  Total Categories
                </p>
                <h3 className="text-4xl font-extrabold text-white mt-3">
                  {categories.length}
                </h3>
                <p className="text-violet-300/70 text-xs mt-3">
                  Product organization
                </p>
              </div>

              <div className="w-12 h-12 rounded-xl bg-violet-400/15 border border-violet-400/20 flex items-center justify-center">
                <FolderOpen className="text-violet-300 w-6 h-6" />
              </div>
            </div>

            <div className="mt-5 h-1 rounded-full bg-violet-950/70 overflow-hidden">
              <div className="h-full w-full bg-gradient-to-r from-violet-500 to-fuchsia-400 rounded-full" />
            </div>
          </div>


          {/* Organized products */}
          <div className="group relative overflow-hidden rounded-2xl border border-emerald-400/20 bg-gradient-to-br from-[#12372F] to-[#11182B] p-6 hover:-translate-y-1 hover:border-emerald-400/50 transition-all duration-300 sm:col-span-2 xl:col-span-1">
            <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-emerald-500/10 blur-2xl" />

            <div className="relative flex justify-between items-start">
              <div>
                <p className="text-emerald-200/70 text-sm font-semibold">
                  Categorized Products
                </p>
                <h3 className="text-4xl font-extrabold text-white mt-3">
                  {categorizedProducts}
                </h3>
                <p className="text-emerald-300/70 text-xs mt-3">
                  {categoryPercentage}% of the catalogue organized
                </p>
              </div>

              <div className="w-12 h-12 rounded-xl bg-emerald-400/15 border border-emerald-400/20 flex items-center justify-center">
                <Layers className="text-emerald-300 w-6 h-6" />
              </div>
            </div>

            <div className="mt-5 h-1 rounded-full bg-emerald-950/70 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-300 rounded-full transition-all"
                style={{ width: `${categoryPercentage}%` }}
              />
            </div>
          </div>

        </div>
      </section>


      {/* QUICK ACTIONS */}
      <section>
        <div className="flex items-center gap-3 mb-5">
          <div className="w-1 h-6 rounded-full bg-violet-400" />
          <h2 className="text-xl font-bold text-white">
            Quick Actions
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

          {/* Add Product */}
          <div className="group relative overflow-hidden rounded-2xl border border-blue-400/20 bg-gradient-to-br from-[#142849] via-[#11182B] to-[#11182B] p-7 hover:border-blue-400/50 transition-all duration-300">

            <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-blue-500/10 blur-3xl group-hover:bg-blue-500/20 transition" />

            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-blue-400/15 border border-blue-400/20 flex items-center justify-center mb-5">
                <Plus className="w-7 h-7 text-blue-300" />
              </div>

              <p className="text-blue-300 text-xs font-bold uppercase tracking-widest">
                Expand your catalogue
              </p>

              <h3 className="text-2xl font-extrabold text-white mt-2">
                Add a New Product
              </h3>

              <p className="text-gray-400 text-sm mt-3 max-w-sm leading-relaxed">
                Introduce a new smartphone, laptop, television or
                accessory to your ElectroLink collection.
              </p>

              <Link
                to="/admin/products"
                className="inline-flex items-center gap-2 mt-7 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-sm font-bold shadow-lg shadow-blue-500/20 hover:shadow-cyan-500/30 hover:-translate-y-0.5 transition-all"
              >
                <Plus size={17} />
                Create Product
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>


          {/* Add Category */}
          <div className="group relative overflow-hidden rounded-2xl border border-pink-400/20 bg-gradient-to-br from-[#351A37] via-[#21182D] to-[#11182B] p-7 hover:border-pink-400/50 transition-all duration-300">

            <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-pink-500/10 blur-3xl group-hover:bg-pink-500/20 transition" />

            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-pink-400/15 border border-pink-400/20 flex items-center justify-center mb-5">
                <FolderOpen className="w-7 h-7 text-pink-300" />
              </div>

              <p className="text-pink-300 text-xs font-bold uppercase tracking-widest">
                Organize your collection
              </p>

              <h3 className="text-2xl font-extrabold text-white mt-2">
                Create a Category
              </h3>

              <p className="text-gray-400 text-sm mt-3 max-w-sm leading-relaxed">
                Build a clear product structure and make your
                electronics catalogue easier to explore.
              </p>

              <Link
                to="/admin/categories"
                className="inline-flex items-center gap-2 mt-7 px-5 py-3 rounded-xl bg-gradient-to-r from-pink-600 to-violet-500 text-white text-sm font-bold shadow-lg shadow-pink-500/20 hover:shadow-violet-500/30 hover:-translate-y-0.5 transition-all"
              >
                <Plus size={17} />
                Create Category
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

        </div>
      </section>


      {/* PRODUCTS PREVIEW */}
      <section className="rounded-3xl border border-[#293956] bg-[#11182B] overflow-hidden">

        <div className="p-6 md:p-7 border-b border-[#293956]">
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-5">

            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-xl md:text-2xl font-extrabold text-white">
                  Product Collection
                </h2>

                <span className="px-2.5 py-1 rounded-lg bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-xs font-bold">
                  {products.length} Products
                </span>
              </div>

              <p className="text-gray-500 text-sm mt-2">
                Explore and manage your electronics collection.
              </p>
            </div>


            {/* Search and filter */}
            <div className="flex flex-col sm:flex-row gap-3 w-full xl:w-auto">

              <div className="relative w-full sm:w-64">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />

                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#080B16] border border-[#293956] text-white pl-11 pr-4 py-3 rounded-xl text-sm outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10 transition"
                />
              </div>

              <div className="relative w-full sm:w-52">
                <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-violet-400 pointer-events-none" />

                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full appearance-none bg-[#080B16] border border-[#293956] text-gray-300 pl-11 pr-4 py-3 rounded-xl text-sm outline-none focus:border-violet-400 transition cursor-pointer"
                >
                  <option value="">All Categories</option>

                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

            </div>
          </div>
        </div>


        {/* Product table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[650px]">

            <thead className="bg-[#0B1222] text-gray-500 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-bold">Product</th>
                <th className="px-6 py-4 font-bold">Category</th>
                <th className="px-6 py-4 font-bold">Price</th>
                <th className="px-6 py-4 font-bold text-right">Details</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#293956]/60">

              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan="4" className="py-16 text-center">
                    <div className="w-14 h-14 mx-auto rounded-2xl bg-violet-400/10 flex items-center justify-center mb-4">
                      <Package className="w-7 h-7 text-violet-300" />
                    </div>

                    <p className="text-white font-semibold">
                      No products found
                    </p>

                    <p className="text-gray-500 text-sm mt-1">
                      Try another search or category.
                    </p>
                  </td>
                </tr>
              ) : (
                filteredProducts.slice(0, 5).map((product) => (
                  <tr
                    key={product.id}
                    className="group hover:bg-white/[0.025] transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">

                        {product.imageUrl ? (
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="w-12 h-12 rounded-xl object-cover bg-white border border-[#293956]"
                          />
                        ) : (
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 border border-blue-400/20 flex items-center justify-center">
                            <Package className="w-6 h-6 text-cyan-300" />
                          </div>
                        )}

                        <div>
                          <p className="text-white font-semibold text-sm">
                            {product.name}
                          </p>

                          <p className="text-gray-500 text-xs mt-1">
                            {product.brand || "No brand specified"}
                            {" · "}
                            ID: {product.id}
                          </p>
                        </div>

                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-2 text-violet-300 text-sm font-medium">
                        <Tag size={14} />
                        {product.category?.name || "Uncategorized"}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <span className="text-white font-bold text-sm">
                        {formatPrice(product.price)}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-right">
                      <Link
                        to="/admin/products"
                        className="inline-flex items-center gap-1.5 text-cyan-400 hover:text-white text-sm font-semibold transition"
                      >
                        Manage
                        <ChevronRight size={16} />
                      </Link>
                    </td>
                  </tr>
                ))
              )}

            </tbody>
          </table>
        </div>


        {/* Table footer */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 p-5 border-t border-[#293956] bg-[#0B1222]/50">

          <p className="text-gray-500 text-xs">
            Showing {Math.min(filteredProducts.length, 5)} of{" "}
            {filteredProducts.length} matching products
          </p>

          <Link
            to="/admin/products"
            className="inline-flex items-center gap-2 text-cyan-400 hover:text-white text-sm font-bold transition"
          >
            View All Products
            <ArrowUpRight size={16} />
          </Link>

        </div>
      </section>


      {/* CATEGORIES OVERVIEW */}
      <section>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">

          <div>
            <div className="flex items-center gap-3">
              <div className="w-1 h-6 rounded-full bg-pink-400" />
              <h2 className="text-xl md:text-2xl font-extrabold text-white">
                Explore Categories
              </h2>
            </div>

            <p className="text-gray-500 text-sm mt-2">
              Your catalogue, organized into collections.
            </p>
          </div>

          <Link
            to="/admin/categories"
            className="inline-flex items-center gap-2 text-violet-300 hover:text-white text-sm font-bold transition"
          >
            Manage Categories
            <ArrowUpRight size={16} />
          </Link>

        </div>


        {categories.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#293956] bg-[#11182B] p-10 text-center">
            <FolderOpen className="w-10 h-10 mx-auto text-gray-500 mb-3" />
            <p className="text-white font-semibold">
              No categories yet
            </p>
            <p className="text-gray-500 text-sm mt-2">
              Create your first category to organize your products.
            </p>
            <Link
              to="/admin/categories"
              className="inline-flex items-center gap-2 mt-5 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-bold transition"
            >
              <Plus size={16} />
              Add Category
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

            {categories.slice(0, 4).map((category, index) => {
              const style = categoryColors[index % categoryColors.length];
              const Icon = style.icon;
              const count = getCategoryCount(category.id);

              const percentage =
                products.length > 0
                  ? Math.round((count / products.length) * 100)
                  : 0;

              return (
                <div
                  key={category.id}
                  className={`group rounded-2xl border border-[#293956] bg-[#11182B] p-5 hover:-translate-y-1 hover:shadow-xl ${style.glow} transition-all duration-300`}
                >

                  <div className="flex items-center justify-between mb-5">
                    <div className={`w-12 h-12 rounded-xl ${style.bg} ${style.border} border flex items-center justify-center`}>
                      <Icon className={`w-6 h-6 ${style.color}`} />
                    </div>

                    <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${style.bg} ${style.color}`}>
                      {count} products
                    </span>
                  </div>

                  <h3 className="text-white font-bold text-lg truncate">
                    {category.name}
                  </h3>

                  <p className="text-gray-500 text-xs mt-2 line-clamp-2 min-h-8">
                    {category.description || "Explore this product collection."}
                  </p>

                  <div className="mt-5">
                    <div className="flex justify-between text-xs mb-2">
                      <span className="text-gray-500">
                        Catalogue share
                      </span>
                      <span className={style.color}>
                        {percentage}%
                      </span>
                    </div>

                    <div className="h-1.5 rounded-full bg-[#080B16] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${style.color.replace("text-", "bg-")}`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>

                  <Link
                    to="/admin/categories"
                    className={`mt-5 flex items-center justify-between text-xs font-bold ${style.color} group-hover:text-white transition`}
                  >
                    Manage category
                    <ArrowUpRight size={15} />
                  </Link>

                </div>
              );
            })}

          </div>
        )}

        {categories.length > 4 && (
          <div className="text-center mt-5">
            <Link
              to="/admin/categories"
              className="text-gray-400 hover:text-cyan-300 text-sm font-semibold transition"
            >
              View all {categories.length} categories
              <ChevronRight size={15} className="inline ml-1" />
            </Link>
          </div>
        )}

      </section>


      {/* FOOTER MESSAGE */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-2 pt-3">
        <p className="text-gray-600 text-xs">
          ElectroLink Admin · Catalogue Management
        </p>

        <div className="flex items-center gap-2 text-gray-500 text-xs">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          Connected to your catalogue
        </div>
      </div>

    </div>
  );
}
