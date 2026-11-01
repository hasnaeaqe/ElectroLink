
import { useState, useEffect } from 'react';
// import axios from 'axios';
import axiosInstance from '../../axiosInstance';

import {
  Plus,
  Search,
  Edit,
  Trash2,
  Package,
  FolderTree,
  Tag,
  RefreshCw,
  Image as ImageIcon,
  AlertCircle,
  Filter,
  ChevronDown,
  ShoppingBag,
  Layers,
  ArrowUpDown
} from 'lucide-react';

import ProductFormModal from './components/ProductFormModal';

// const API_URL = 'http://localhost:9090/api';

export default function AdminProducts() {

  // ==========================================
  // STATES
  // ==========================================

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortOrder, setSortOrder] = useState('newest');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // ==========================================
  // FETCH DATA
  // ==========================================

  const fetchData = async () => {
    try {
      setLoading(true);
      setError('');

      const [prodRes, catRes] = await Promise.all([
        axiosInstance.get(`/products`),
        axiosInstance.get(`/categories`)
      ]);

      setProducts(prodRes.data);
      setCategories(catRes.data);

    } catch (err) {
      console.error('Fetch error:', err);

      setError(
        'Impossible de charger les données. Vérifiez votre connexion au serveur.'
      );

      throw err;

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData().catch(() => {});
  }, []);

  // ==========================================
  // OPEN / CLOSE MODAL
  // ==========================================

  const openModal = (product = null) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  // ==========================================
  // SAVE PRODUCT
  // ==========================================

  const handleSaveProduct = async (payload) => {

    if (selectedProduct) {
      await axiosInstance.put(
        `/products/${selectedProduct.id}`,
        payload
      );
    } else {
      await axiosInstance.post(
        `/products`,
        payload
      );
    }

    await fetchData();
  };

  // ==========================================
  // DELETE PRODUCT
  // ==========================================

  const handleDelete = async (id) => {

    const confirmed = window.confirm(
      'Êtes-vous sûr de vouloir supprimer ce produit ? Cette action est irréversible.'
    );

    if (!confirmed) return;

    try {
      await axiosInstance.delete(`/products/${id}`);
      await fetchData();

    } catch (err) {
      console.error('Delete error:', err);

      alert(
        err.response?.data?.message ||
        'Impossible de supprimer ce produit.'
      );
    }
  };

  // ==========================================
  // SEARCH AND FILTER
  // ==========================================

  const filteredProducts = products
    .filter((product) => {

      const searchValue = search.toLowerCase().trim();

      const matchesSearch =
        product.name?.toLowerCase().includes(searchValue) ||
        product.brand?.toLowerCase().includes(searchValue) ||
        product.description?.toLowerCase().includes(searchValue);

      const matchesCategory =
        selectedCategory === 'all' ||
        String(product.category?.id) === String(selectedCategory);

      return matchesSearch && matchesCategory;
    })

    .sort((a, b) => {

      if (sortOrder === 'name') {
        return (a.name || '').localeCompare(b.name || '');
      }

      if (sortOrder === 'price-asc') {
        return Number(a.price) - Number(b.price);
      }

      if (sortOrder === 'price-desc') {
        return Number(b.price) - Number(a.price);
      }

      return new Date(b.createdAt || 0) -
        new Date(a.createdAt || 0);
    });

  // ==========================================
  // FORMAT PRICE
  // ==========================================

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-MA', {
      style: 'currency',
      currency: 'MAD',
      maximumFractionDigits: 2
    }).format(Number(price || 0));
  };

  // ==========================================
  // FORMAT DATE
  // ==========================================

  const formatDate = (date) => {
    if (!date) return 'Non disponible';

    return new Date(date).toLocaleDateString('fr-FR');
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div className="space-y-8 pb-10">

      {/* ======================================
          PAGE HEADER
      ====================================== */}

      <div className="relative overflow-hidden rounded-2xl border border-electro-border bg-gradient-to-br from-[#11182B] via-[#101A30] to-[#15132D] p-6 md:p-8">

        {/* DECORATIVE BACKGROUND */}

        <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-20 right-1/3 h-48 w-48 rounded-full bg-electro-cyan/10 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">

          <div>

            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-electro-cyan/20 bg-electro-cyan/10 px-3 py-1.5 text-xs font-semibold tracking-wider text-electro-cyan">

              <Package size={14} />

              ADMINISTRATION / CATALOGUE

            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
              Gestion des produits
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-gray-400 md:text-base">
              Gérez les produits affichés dans votre catalogue ElectroLink.
              Ajoutez, modifiez et organisez facilement vos produits.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">

              <span className="flex items-center gap-2 rounded-lg border border-electro-border bg-electro-bg/60 px-3 py-2 text-gray-300">
                <Package size={15} className="text-electro-cyan" />
                {products.length} produits
              </span>

              <span className="flex items-center gap-2 rounded-lg border border-electro-border bg-electro-bg/60 px-3 py-2 text-gray-300">
                <FolderTree size={15} className="text-violet-400" />
                {categories.length} catégories
              </span>

            </div>

          </div>

          <div className="relative flex flex-wrap items-center gap-3">

            <button
              onClick={() => fetchData().catch(() => {})}
              className="flex items-center gap-2 rounded-xl border border-electro-border bg-electro-bg/70 px-4 py-3 text-sm font-semibold text-gray-300 transition hover:border-electro-cyan hover:text-white"
            >
              <RefreshCw size={17} />
              Actualiser
            </button>

            <button
              onClick={() => openModal()}
              className="flex items-center gap-2 rounded-xl bg-electro-cyan px-5 py-3 text-sm font-bold text-electro-bg shadow-lg shadow-cyan-500/10 transition hover:bg-white"
            >
              <Plus size={18} />
              Ajouter un produit
            </button>

          </div>

        </div>
      </div>

      {/* ======================================
          STATISTICS
      ====================================== */}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

        {/* TOTAL PRODUCTS */}

        <div className="rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-600/20 to-blue-900/10 p-5">

          <div className="flex items-start justify-between">

            <div>
              <p className="text-sm text-gray-400">
                Total des produits
              </p>

              <h2 className="mt-2 text-3xl font-extrabold text-white">
                {products.length}
              </h2>

              <p className="mt-2 text-xs text-blue-400">
                Produits enregistrés
              </p>
            </div>

            <div className="rounded-xl bg-blue-500/15 p-3 text-blue-400">
              <Package size={25} />
            </div>

          </div>
        </div>

        {/* TOTAL CATEGORIES */}

        <div className="rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-600/20 to-violet-900/10 p-5">

          <div className="flex items-start justify-between">

            <div>
              <p className="text-sm text-gray-400">
                Catégories disponibles
              </p>

              <h2 className="mt-2 text-3xl font-extrabold text-white">
                {categories.length}
              </h2>

              <p className="mt-2 text-xs text-violet-400">
                Catégories du catalogue
              </p>
            </div>

            <div className="rounded-xl bg-violet-500/15 p-3 text-violet-400">
              <FolderTree size={25} />
            </div>

          </div>
        </div>

        {/* CATEGORIZED PRODUCTS */}

        <div className="rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-cyan-600/20 to-cyan-900/10 p-5 sm:col-span-2 xl:col-span-1">

          <div className="flex items-start justify-between">

            <div>
              <p className="text-sm text-gray-400">
                Produits catégorisés
              </p>

              <h2 className="mt-2 text-3xl font-extrabold text-white">
                {products.filter((p) => p.category?.id).length}
              </h2>

              <p className="mt-2 text-xs text-electro-cyan">
                Associés à une catégorie
              </p>
            </div>

            <div className="rounded-xl bg-cyan-500/15 p-3 text-electro-cyan">
              <Layers size={25} />
            </div>

          </div>
        </div>

      </div>

      {/* ======================================
          SEARCH AND FILTERS
      ====================================== */}

      <div className="rounded-2xl border border-electro-border bg-electro-card p-5">

        <div className="flex flex-col gap-4 lg:flex-row">

          {/* SEARCH */}

          <div className="relative flex-1">

            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            />

            <input
              type="text"
              placeholder="Rechercher par nom, marque ou description..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-electro-border bg-electro-bg py-3 pl-12 pr-4 text-white placeholder-gray-500 outline-none transition focus:border-electro-cyan"
            />

          </div>

          {/* CATEGORY FILTER */}

          <div className="relative lg:w-64">

            <Filter
              size={17}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            />

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full appearance-none rounded-xl border border-electro-border bg-electro-bg py-3 pl-11 pr-10 text-gray-300 outline-none transition focus:border-electro-cyan"
            >
              <option value="all">
                Toutes les catégories
              </option>

              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>

            <ChevronDown
              size={17}
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
            />

          </div>

          {/* SORT */}

          <div className="relative lg:w-52">

            <ArrowUpDown
              size={17}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            />

            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="w-full appearance-none rounded-xl border border-electro-border bg-electro-bg py-3 pl-11 pr-10 text-gray-300 outline-none transition focus:border-electro-cyan"
            >
              <option value="newest">Plus récents</option>
              <option value="name">Nom A - Z</option>
              <option value="price-asc">Prix croissant</option>
              <option value="price-desc">Prix décroissant</option>
            </select>

            <ChevronDown
              size={17}
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
            />

          </div>

        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">

          <p className="text-sm text-gray-500">
            <span className="font-semibold text-white">
              {filteredProducts.length}
            </span>{' '}
            résultat(s) trouvé(s)
          </p>

          {(search || selectedCategory !== 'all') && (

            <button
              onClick={() => {
                setSearch('');
                setSelectedCategory('all');
              }}
              className="text-sm text-electro-cyan transition hover:text-white"
            >
              Réinitialiser les filtres
            </button>

          )}

        </div>

      </div>

      {/* ======================================
          ERROR MESSAGE
      ====================================== */}

      {error && (

        <div className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-red-400">

          <AlertCircle size={20} className="mt-0.5 shrink-0" />

          <div className="flex-1">
            <p className="font-semibold">
              Erreur de chargement
            </p>

            <p className="mt-1 text-sm">
              {error}
            </p>
          </div>

          <button
            onClick={() => fetchData().catch(() => {})}
            className="text-sm font-bold hover:text-white"
          >
            Réessayer
          </button>

        </div>

      )}

      {/* ======================================
          PRODUCTS TABLE
      ====================================== */}

      <div className="overflow-hidden rounded-2xl border border-electro-border bg-electro-card">

        {/* TABLE HEADER */}

        <div className="flex flex-col justify-between gap-3 border-b border-electro-border p-5 sm:flex-row sm:items-center">

          <div>
            <h2 className="text-lg font-bold text-white">
              Liste des produits
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Consultez et modifiez les informations des produits.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
            Catalogue
          </div>

        </div>

        {/* LOADING */}

        {loading ? (

          <div className="flex flex-col items-center justify-center py-20">

            <RefreshCw
              size={30}
              className="animate-spin text-electro-cyan"
            />

            <p className="mt-4 text-gray-400">
              Chargement des produits...
            </p>

          </div>

        ) : filteredProducts.length === 0 ? (

          /* EMPTY STATE */

          <div className="flex flex-col items-center justify-center px-5 py-20 text-center">

            <div className="rounded-2xl border border-electro-border bg-electro-bg p-5">
              <Package size={35} className="text-gray-500" />
            </div>

            <h3 className="mt-5 text-lg font-bold text-white">
              Aucun produit trouvé
            </h3>

            <p className="mt-2 max-w-sm text-sm text-gray-500">
              {products.length === 0
                ? 'Votre catalogue est encore vide. Ajoutez votre premier produit.'
                : 'Aucun produit ne correspond à votre recherche ou aux filtres sélectionnés.'}
            </p>

            {products.length === 0 && (

              <button
                onClick={() => openModal()}
                className="mt-5 flex items-center gap-2 rounded-xl bg-electro-cyan px-5 py-3 font-bold text-electro-bg transition hover:bg-white"
              >
                <Plus size={18} />
                Ajouter un produit
              </button>

            )}

          </div>

        ) : (

          /* TABLE */

          <div className="overflow-x-auto">

            <table className="w-full min-w-[850px] text-left">

              <thead className="bg-electro-bg/80 text-xs uppercase tracking-wider text-gray-400">

                <tr>
                  <th className="px-6 py-4 font-semibold">
                    Produit
                  </th>

                  <th className="px-6 py-4 font-semibold">
                    Catégorie
                  </th>

                  <th className="px-6 py-4 font-semibold">
                    Prix
                  </th>

                  <th className="px-6 py-4 font-semibold">
                    Date d'ajout
                  </th>

                  <th className="px-6 py-4 text-right font-semibold">
                    Actions
                  </th>
                </tr>

              </thead>

              <tbody>

                {filteredProducts.map((product) => (

                  <tr
                    key={product.id}
                    className="border-t border-electro-border/60 transition hover:bg-electro-bg/40"
                  >

                    {/* PRODUCT */}

                    <td className="px-6 py-4">

                      <div className="flex items-center gap-4">

                        <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-electro-border bg-electro-bg">

                          {product.imageUrl ? (

                            <img
                              src={product.imageUrl}
                              alt={product.name}
                              className="h-full w-full object-cover"
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                              }}
                            />

                          ) : (

                            <ImageIcon
                              size={23}
                              className="text-gray-600"
                            />

                          )}

                        </div>

                        <div className="min-w-0">

                          <p className="max-w-[220px] truncate font-bold text-white">
                            {product.name}
                          </p>

                          <p className="mt-1 text-sm text-gray-500">
                            {product.brand || 'Marque non précisée'}
                          </p>

                        </div>

                      </div>

                    </td>

                    {/* CATEGORY */}

                    <td className="px-6 py-4">

                      <span className="inline-flex items-center gap-2 rounded-lg border border-violet-500/20 bg-violet-500/10 px-3 py-1.5 text-xs font-semibold text-violet-300">

                        <Tag size={13} />

                        {product.category?.name || 'Non catégorisé'}

                      </span>

                    </td>

                    {/* PRICE */}

                    <td className="px-6 py-4">

                      <p className="whitespace-nowrap font-bold text-electro-cyan">
                        {formatPrice(product.price)}
                      </p>

                    </td>

                    {/* DATE */}

                    <td className="px-6 py-4">

                      <p className="text-sm text-gray-400">
                        {formatDate(product.createdAt)}
                      </p>

                    </td>

                    {/* ACTIONS */}

                    <td className="px-6 py-4">

                      <div className="flex items-center justify-end gap-2">

                        <button
                          onClick={() => openModal(product)}
                          title="Modifier le produit"
                          className="rounded-lg bg-blue-500/10 p-2.5 text-blue-400 transition hover:bg-blue-500 hover:text-white"
                        >
                          <Edit size={17} />
                        </button>

                        <button
                          onClick={() => handleDelete(product.id)}
                          title="Supprimer le produit"
                          className="rounded-lg bg-red-500/10 p-2.5 text-red-400 transition hover:bg-red-500 hover:text-white"
                        >
                          <Trash2 size={17} />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

        {/* TABLE FOOTER */}

        {!loading && filteredProducts.length > 0 && (

          <div className="flex flex-col justify-between gap-2 border-t border-electro-border px-6 py-4 text-sm text-gray-500 sm:flex-row">

            <span>
              Affichage de {filteredProducts.length} produit(s)
            </span>

            <span>
              Total catalogue :{' '}
              <strong className="text-white">
                {products.length}
              </strong>
            </span>

          </div>

        )}

      </div>

      {/* ======================================
          PRODUCT FORM MODAL
      ====================================== */}

      <ProductFormModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSave={handleSaveProduct}
        product={selectedProduct}
        categories={categories}
      />

    </div>
  );
}
