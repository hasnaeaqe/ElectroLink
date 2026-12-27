import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, ShieldCheck, Truck, MessageCircle, Tag, Package, CheckCircle2 } from 'lucide-react';
import { formatPrice } from '../utils/formatPrice';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`http://localhost:9090/api/products/${id}`);
        setProduct(response.data);
      } catch (err) {
        console.error("Erreur:", err);
        setError("Produit introuvable.");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleWhatsAppOrder = () => {
    if (!product) return;
    const phoneNumber = "212612345678"; // Numéro d'exemple
    const prix = formatPrice(product.price);
    const enStock = product.stockQuantity > 0;

    const lignes = [
      'Bonjour,',
      '',
      enStock
        ? 'Je souhaite commander le produit suivant sur ElectroLink :'
        : 'Ce produit est affiché en rupture de stock sur ElectroLink. Pouvez-vous me dire quand il sera de nouveau disponible ?',
      '',
      `*Produit :* ${product.name}`,
      product.brand ? `*Marque :* ${product.brand}` : null,
      `*Prix unitaire :* ${prix} MAD`,
      enStock ? '*Quantité :* 1' : null,
      `*Lien :* ${window.location.href}`,
      ...(enStock
        ? [
            '',
            '*Mes informations de livraison*',
            'Nom complet : ',
            'Ville : ',
            'Adresse : ',
            '',
            'Merci de me confirmer la disponibilité, les frais et le délai de livraison.',
          ]
        : []),
      '',
      'Cordialement.',
    ];

    const message = encodeURIComponent(lignes.filter((ligne) => ligne !== null).join('\n'));
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  if (loading) return <div className="pt-40 text-center text-electro-cyan text-xl animate-pulse">Chargement du produit...</div>;
  if (error) return <div className="pt-40 text-center text-red-500 text-xl">{error}</div>;
  if (!product) return null;

  return (
    <section className="pt-48 pb-20 px-6 max-w-[1400px] mx-auto">
      
      <Link 
        to="/catalog" 
        className="inline-flex items-center gap-2 bg-[#11182B] border border-electro-border text-cyan-400 px-6 py-3 rounded-full hover:bg-cyan-500 hover:text-[#050B14] transition-all mb-10 font-bold text-base shadow-lg"
      >
        <ArrowLeft className="w-5 h-5" /> Retour au catalogue
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-[#11182B] border border-electro-border rounded-[2.5rem] p-8 lg:p-14 shadow-2xl">
        
        <div className="relative rounded-3xl overflow-hidden bg-white border border-electro-border h-[400px] lg:h-[650px] flex items-center justify-center p-8 shadow-inner">
          <img 
            src={product.imageUrl || 'https://via.placeholder.com/600x600?text=No+Image'} 
            alt={product.name} 
            className="w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.2)]"
          />

          <div className="absolute top-6 left-6">
            <span className={`text-sm font-bold px-5 py-2.5 rounded-full border backdrop-blur-md shadow-lg ${
              product.stockQuantity > 0 
                ? 'bg-cyan-500/10 text-cyan-600 border-cyan-500/30' 
                : 'bg-red-500/10 text-red-600 border-red-500/30'
            }`}>
              {product.stockQuantity > 0 ? 'En Stock' : 'Rupture de stock'}
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-center">
          

          {product.brand && (
            <p className="text-cyan-400 text-base font-extrabold tracking-widest uppercase mb-4 flex items-center gap-2">
              <Tag className="w-5 h-5" /> {product.brand}
            </p>
          )}


          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
            {product.name}
          </h1>


          <div className="flex items-end gap-3 mb-8 bg-[#050B14] border border-electro-border rounded-2xl p-6 w-fit">
            <span className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              {formatPrice(product.price)}
            </span>
            <span className="text-2xl font-bold text-gray-400 mb-2">MAD</span>
          </div>


          <p className="text-gray-300 text-lg leading-relaxed mb-10 border-l-4 border-cyan-400 pl-4">
            {product.description}
          </p>


          {product.specifications && (
            <div className="mb-10 bg-[#050B14] border border-electro-border rounded-3xl p-8">
              <h3 className="text-white text-xl font-extrabold mb-6 flex items-center gap-3">
                <Package className="w-6 h-6 text-cyan-400" /> Spécifications
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {product.specifications.split(/[,\n]/).map((spec, index) => {
                  if (!spec.trim()) return null;
                  return (
                    <div key={index} className="flex items-center gap-3 bg-[#11182B] p-3 rounded-xl border border-electro-border/50">
                      <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0" />
                      <span className="text-gray-200 text-base font-medium">{spec.trim()}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}


          <button 
            onClick={handleWhatsAppOrder}
            className="w-full flex items-center justify-center gap-3 bg-[#25D366] text-white px-8 py-6 rounded-full text-xl font-extrabold hover:bg-[#128C7E] transition-all shadow-[0_0_30px_rgba(37,211,102,0.4)] hover:shadow-[0_0_40px_rgba(37,211,102,0.6)] transform hover:-translate-y-1"
          >
            <MessageCircle className="w-7 h-7" /> Commander via WhatsApp
          </button>


          <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="flex items-center gap-3 bg-[#050B14] border border-electro-border p-4 rounded-2xl">
              <ShieldCheck className="w-6 h-6 text-cyan-400" />
              <span className="text-base font-bold text-white">100% Original</span>
            </div>
            <div className="flex items-center gap-3 bg-[#050B14] border border-electro-border p-4 rounded-2xl">
              <Truck className="w-6 h-6 text-cyan-400" />
              <span className="text-base font-bold text-white">Livraison rapide</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}