import { ShoppingBag, MessageCircle, ShieldCheck, Truck, Star } from 'lucide-react';
import { Link } from 'react-router-dom'; 

export default function Hero() {
  return (
    <section className="pt-40 pb-16 px-6 max-w-[1400px] mx-auto flex flex-col items-center text-center">
      
      <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-electro-border bg-electro-card text-base md:text-lg text-electro-cyan mb-8 font-semibold">
        <span className="w-2.5 h-2.5 rounded-full bg-electro-cyan animate-pulse"></span>
        SMARTPHONES, AIRPODS & ACCESSOIRES AU MAROC
      </div>

      <h1 className="text-5xl sm:text-6xl md:text-8xl font-extrabold text-white max-w-5xl leading-tight tracking-tight">
        LA TECH ORIGINALE, <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-electro-cyan to-electro-blue">
          LIVRÉE CHEZ VOUS.
        </span>
      </h1>

      <div className="mt-8 text-gray-300 max-w-4xl text-lg md:text-xl leading-relaxed">
        <p>
          Smartphones, écouteurs et accessoires originaux, <span className="text-white font-bold">livrés partout au Maroc</span>.
        </p>
        <p className="mt-4 text-electro-cyan font-bold text-xl md:text-2xl" dir="rtl" lang="ar">
          طلب دابا، وغادي يوصلك حتى لباب دارك.
        </p>
      </div>

      <div className="mt-12 flex flex-col sm:flex-row gap-5">
        <Link 
          to="/catalog" 
          className="flex items-center justify-center gap-2 bg-gradient-to-r from-electro-blue to-electro-cyan text-white px-10 py-4 rounded-full text-lg font-bold hover:opacity-90 transition shadow-[0_0_20px_rgba(0,229,255,0.4)]"
        >
          <ShoppingBag className="w-5 h-5" /> Voir le catalogue
        </Link>

        <a 
          href="https://wa.me/212612345678?text=Bonjour%2C%20je%20souhaite%20passer%20une%20commande%20sur%20ElectroLink.%20Pouvez-vous%20m%27aider%20%3F" 
          target="_blank" 
          rel="noreferrer"
          className="flex items-center justify-center gap-2 bg-[#25D366] text-white px-10 py-4 rounded-full text-lg font-bold hover:bg-[#128C7E] transition shadow-[0_0_20px_rgba(37,211,102,0.3)]"
        >
          <MessageCircle className="w-5 h-5" /> Commander via WhatsApp
        </a>
      </div>

      <div className="mt-20 w-full relative rounded-3xl border border-electro-border bg-gradient-to-b from-electro-card to-electro-bg p-3 overflow-hidden shadow-2xl">
         <div className="w-full h-[400px] md:h-[550px] rounded-2xl relative overflow-hidden">
            <img 
              src="/hero-image.png" 
              alt="Produits ElectroLink" 
              className="w-full h-full object-cover" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-electro-bg via-transparent to-transparent"></div>
            
            <div className="absolute bottom-10 left-10 text-left">
              <p className="text-electro-cyan text-sm font-bold tracking-widest mb-2">ELECTROLINK</p>
              <h3 className="text-white text-2xl md:text-3xl font-bold">iPhone, AirPods, PS5 & Plus</h3>
            </div>
         </div>
      </div>

      <div className="mt-16 w-full grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-electro-border pt-10">
        {[
          { icon: ShieldCheck, title: "100% original", sub: "Produits scellés" },
          { icon: ShieldCheck, title: "Garantie", sub: "Support direct" },
          { icon: Truck, title: "Livraison partout au Maroc", sub: "Expédition rapide" },
          { icon: Star, title: "Confirmation WhatsApp", sub: "Avant l'expédition" },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-4 text-left">
            <item.icon className="w-8 h-8 text-electro-cyan shrink-0" />
            <div>
              <p className="text-white text-base font-bold">{item.title}</p>
              <p className="text-gray-500 text-sm">{item.sub}</p>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}