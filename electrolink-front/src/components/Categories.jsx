import { useState, useEffect } from 'react';
import { ArrowRight, Smartphone, Headphones, Speaker, BatteryCharging, Gamepad2, Watch } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get('http://localhost:9090/api/categories');
        setCategories(response.data);
      } catch (err) {
        console.error("Erreur dial l'backend:", err);
        setError("Impossible de charger les catégories. Vérifiez que le backend est lancé.");
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const getIconForCategory = (name) => {
    const lowerName = name.toLowerCase();
    if (lowerName.includes('smartphone') || lowerName.includes('téléphone')) return <Smartphone className="w-8 h-8" />;
    if (lowerName.includes('airpod') || lowerName.includes('écouteur')) return <Headphones className="w-8 h-8" />;
    if (lowerName.includes('casque') || lowerName.includes('audio')) return <Speaker className="w-8 h-8" />;
    if (lowerName.includes('chargeur') || lowerName.includes('câble')) return <BatteryCharging className="w-8 h-8" />;
    if (lowerName.includes('console') || lowerName.includes('gaming')) return <Gamepad2 className="w-8 h-8" />;
    if (lowerName.includes('montre') || lowerName.includes('watch')) return <Watch className="w-8 h-8" />;
    return <Smartphone className="w-8 h-8" />; // Default
  };

  if (loading) {
    return <div className="py-20 text-center text-electro-cyan text-xl animate-pulse">Chargement des catégories...</div>;
  }

  if (error) {
    return <div className="py-20 text-center text-red-500 text-xl">{error}</div>;
  }

  return (
    <section className="py-20 px-6 max-w-[1400px] mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <p className="text-electro-cyan text-sm font-bold tracking-widest uppercase mb-3">Nos Catégories</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
            Explorez nos <br /> Produits Tech
          </h2>
        </div>
        <p className="text-gray-400 max-w-md text-lg">
          Des produits originaux, sélectionnés pour vous. Livraison rapide partout au Maroc.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat, i) => (
          <div 
            key={cat.id} 
            className="group relative bg-electro-card border border-electro-border rounded-2xl p-8 hover:border-electro-cyan/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,229,255,0.05)] overflow-hidden"
          >
            <div className="absolute -right-4 -top-4 text-electro-cyan/5 group-hover:text-electro-cyan/10 transition-colors duration-500">
              {getIconForCategory(cat.name)}
            </div>

            <div className="relative z-10">
              <div className="flex justify-between items-start mb-6">

                <div className="w-16 h-16 rounded-2xl bg-electro-bg border border-electro-border flex items-center justify-center text-electro-cyan group-hover:border-electro-cyan/50 transition-colors">
                  {getIconForCategory(cat.name)}
                </div>
                

                <span className="text-xs text-electro-cyan bg-electro-cyan/10 px-3 py-1 rounded-full border border-electro-cyan/20">
                  {cat.productsCount || cat.itemsCount || "Explorer"}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-white mb-3">{cat.name}</h3>
              <p className="text-gray-400 text-sm mb-8 line-clamp-2">{cat.description}</p>

              <Link 
                to={`/catalog?category=${cat.id}`} 
                className="inline-flex items-center text-electro-cyan text-sm font-bold group-hover:translate-x-2 transition-transform"
              >
                Voir les produits <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}