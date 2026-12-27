import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Tag, ChevronLeft, ChevronRight, Filter, DollarSign, Search, Sparkles, Package } from 'lucide-react';
import { formatPrice } from '../utils/formatPrice';

export default function Catalog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryId = searchParams.get('category');
  const searchQuery = searchParams.get('search');

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  useEffect(() => {
    axios.get('http://localhost:9090/api/categories')
      .then(res => setCategories(res.data))
      .catch(err => console.error("Erreur catégories:", err));
  }, []);

useEffect(() => {

    const fetchProducts = async () => {

        setLoading(true);
        setError(null);

        try {
            let response;

            if (minPrice !== "" || maxPrice !== "") {

            const params = {};

            if (minPrice !== "") {
                params.lowPrice = Number(minPrice);
            }

            if (maxPrice !== "") {
                params.highPrice = Number(maxPrice);
            }

            if (
                (minPrice !== "" && (!Number.isFinite(params.lowPrice) || params.lowPrice < 0)) ||
                (maxPrice !== "" && (!Number.isFinite(params.highPrice) || params.highPrice < 0)) ||
                (minPrice !== "" && maxPrice !== "" && params.lowPrice > params.highPrice)
            ) {
                setError("Veuillez saisir une fourchette de prix valide.");
                setProducts([]);
                return;
            }

            response = await axios.get(
                'http://localhost:9090/api/products/price',
                { params }
            );

        } else {


                if (searchQuery || categoryId) {

                    const params = {};

                    if (searchQuery) {
                        params.name = searchQuery;
                    }

                    if (categoryId) {
                        params.categoryId = categoryId;
                    }

                    response = await axios.get(
                        'http://localhost:9090/api/products/search',
                        { params }
                    );

                } else {

    
                    response = await axios.get(
                        'http://localhost:9090/api/products'
                    );
                }
            }

            setProducts(response.data);
            setCurrentPage(1);

        } catch (err) {
            console.error("Erreur produits:", err);
            setError("Impossible de charger les produits.");
            setProducts([]);

        } finally {
            setLoading(false);
        }
    };

    fetchProducts();

}, [categoryId, searchQuery, minPrice, maxPrice])

const filteredProducts = products
  const indexOfLastProduct = currentPage * itemsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - itemsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const nextPage = () => { if (currentPage < totalPages) setCurrentPage(currentPage + 1); };
  const prevPage = () => { if (currentPage > 1) setCurrentPage(currentPage - 1); };

  return (
    <section className="pt-40 pb-20 px-6 max-w-[1400px] mx-auto">
      
      <div className="relative overflow-hidden rounded-3xl border border-electro-border bg-gradient-to-br from-[#11182B] via-[#101A30] to-[#15132D] p-8 md:p-12 mb-12 shadow-2xl">
        <div className="absolute -top-20 -right-10 w-64 h-64 rounded-full bg-cyan-400/10 blur-[80px]"></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-cyan-300 mb-4">
              <Sparkles size={14} /> Notre Catalogue
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white">
              {searchQuery ? `Résultats pour "${searchQuery}"` : 'Tous nos Produits'}
            </h1>
            <p className="text-gray-400 mt-3 text-lg max-w-xl">
              Découvrez notre sélection de produits tech originaux, livrés partout au Maroc.
            </p>
          </div>
          <div className="bg-[#0b0e19]/60 border border-cyan-500/20 px-6 py-4 rounded-2xl backdrop-blur-sm text-center">
            <p className="text-3xl font-extrabold text-white">{filteredProducts.length}</p>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Produits trouvés</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        
        <aside className="w-full lg:w-1/4">
          <div className="bg-[#11182B] border border-electro-border rounded-3xl p-6 sticky top-40">
            

            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Filter className="w-5 h-5 text-cyan-400" /> Catégories
            </h3>
            <ul className="space-y-2 mb-10">
              <li>
                <button onClick={() => setSearchParams({})} className={`w-full text-left px-4 py-3 rounded-xl text-base font-bold transition-all ${!categoryId && !searchQuery ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'text-gray-400 hover:bg-[#050B14] hover:text-white border border-transparent'}`}>
                  Tous les produits
                </button>
              </li>
              {categories.map((cat) => (
                <li key={cat.id}>
                  <button onClick={() => setSearchParams({ category: cat.id })} className={`w-full text-left px-4 py-3 rounded-xl text-base font-bold transition-all ${categoryId === String(cat.id) ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'text-gray-400 hover:bg-[#050B14] hover:text-white border border-transparent'}`}>
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>


            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2 border-t border-electro-border pt-6">
              <DollarSign className="w-5 h-5 text-cyan-400" /> Prix (MAD)
            </h3>
            <div className="flex items-center gap-3">
              <div className="relative w-full">
                <input 
                  type="number" 
                  placeholder="Min" 
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="w-full bg-[#050B14] border border-electro-border text-white px-4 py-3 rounded-xl text-base font-medium focus:outline-none focus:border-cyan-400"
                />
              </div>
              <span className="text-gray-500">-</span>
              <div className="relative w-full">
                <input 
                  type="number" 
                  placeholder="Max" 
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-full bg-[#050B14] border border-electro-border text-white px-4 py-3 rounded-xl text-base font-medium focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>
          </div>
        </aside>

        <div className="w-full lg:w-3/4">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-[#11182B] border border-electro-border rounded-3xl overflow-hidden animate-pulse">
                  <div className="h-72 bg-[#0b0e19]"></div>
                  <div className="p-6 space-y-4">
                    <div className="h-4 bg-[#0b0e19] rounded w-1/3"></div>
                    <div className="h-6 bg-[#0b0e19] rounded w-3/4"></div>
                    <div className="h-4 bg-[#0b0e19] rounded w-full"></div>
                    <div className="h-8 bg-[#0b0e19] rounded w-1/2 mt-4"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="text-center text-red-500 text-xl py-20">{error}</div>
          ) : filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center bg-[#11182B] border border-electro-border rounded-3xl">
              <Package size={50} className="text-gray-500 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">Aucun produit trouvé</h3>
              <p className="text-gray-400">Essayez de modifier vos filtres ou votre recherche.</p>
              <button onClick={() => { setMinPrice(""); setMaxPrice(""); setSearchParams({}); }} className="mt-6 px-6 py-3 bg-cyan-500 text-[#050B14] font-bold rounded-xl hover:bg-white transition">
                Réinitialiser les filtres
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {currentProducts.map((product) => (
                  <Link 
                    to={`/product/${product.id}`}
                    key={product.id} 
                    className="group bg-[#11182B] border border-electro-border rounded-3xl overflow-hidden hover:border-cyan-400/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,229,255,0.08)] hover:-translate-y-1 flex flex-col"
                  >
        
                    <div className="h-72 bg-white relative overflow-hidden flex items-center justify-center p-4">
                      <img 
                        src={product.imageUrl || 'https://via.placeholder.com/400x400?text=No+Image'} 
                        alt={product.name} 
                        className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" 
                      />
            
                      {product.brand && (
                        <span className="absolute top-4 left-4 bg-[#050B14]/80 backdrop-blur-md text-cyan-400 text-xs font-bold px-3 py-1.5 rounded-full border border-cyan-400/30 flex items-center gap-1 shadow-lg">
                          <Tag className="w-3 h-3" /> {product.brand}
                        </span>
                      )}
                    </div>

        
                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className="text-xl font-bold text-white mb-2 line-clamp-1 group-hover:text-cyan-400 transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-gray-400 text-sm mb-6 line-clamp-2">
                        {product.description}
                      </p>

                      <div className="mt-auto pt-4 border-t border-electro-border flex items-center justify-between">
                        <span className="text-2xl font-extrabold text-white">
                          {formatPrice(product.price)} <span className="text-sm text-cyan-400">MAD</span>
                        </span>
                        <span className="text-sm font-bold text-cyan-400 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                          Voir <ChevronRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

    
              {totalPages > 1 && (
                <div className="mt-16 flex items-center justify-center gap-4">
                  <button onClick={prevPage} disabled={currentPage === 1} className="w-12 h-12 rounded-xl bg-[#11182B] border border-electro-border flex items-center justify-center text-white hover:bg-cyan-500 hover:text-[#050B14] disabled:opacity-30 disabled:cursor-not-allowed transition-all">
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  
                  <div className="flex items-center gap-2">
                    {[...Array(totalPages)].map((_, i) => (
                      <button 
                        key={i} 
                        onClick={() => setCurrentPage(i + 1)}
                        className={`w-10 h-10 rounded-xl font-bold text-base transition-all ${currentPage === i + 1 ? 'bg-cyan-500 text-[#050B14]' : 'bg-[#11182B] text-gray-400 hover:text-white border border-electro-border'}`}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>

                  <button onClick={nextPage} disabled={currentPage === totalPages} className="w-12 h-12 rounded-xl bg-[#11182B] border border-electro-border flex items-center justify-center text-white hover:bg-cyan-500 hover:text-[#050B14] disabled:opacity-30 disabled:cursor-not-allowed transition-all">
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}