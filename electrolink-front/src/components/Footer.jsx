import { ThumbsUp, Camera, MessageCircle, Mail, MapPin, Phone, ArrowRight, ShieldCheck, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-electro-bg border-t border-electro-border pt-24 pb-12 px-6">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-16 mb-20">
        
        <div>
          <Link to="/" className="text-5xl font-extrabold text-white tracking-tight flex items-center gap-1 mb-8">
            ElectroLink<span className="text-electro-cyan">.</span>
          </Link>
          <p className="text-gray-300 text-lg leading-relaxed mb-10">
            Votre boutique tech N°1 au Maroc. Smartphones, AirPods, casques et chargeurs originaux. 
            <span className="text-electro-cyan font-bold"> Livraison rapide partout au Maroc.</span>
          </p>
          <div className="flex items-center gap-5">
            <a href="#" className="w-14 h-14 rounded-full bg-electro-card border border-electro-border flex items-center justify-center text-gray-300 hover:text-electro-cyan hover:border-electro-cyan transition-all hover:scale-110">
              <ThumbsUp className="w-7 h-7" />
            </a>
            <a href="#" className="w-14 h-14 rounded-full bg-electro-card border border-electro-border flex items-center justify-center text-gray-300 hover:text-electro-cyan hover:border-electro-cyan transition-all hover:scale-110">
              <Camera className="w-7 h-7" />
            </a>
            <a href="https://wa.me/212612345678" target="_blank" rel="noreferrer" className="w-14 h-14 rounded-full bg-electro-card border border-electro-border flex items-center justify-center text-gray-300 hover:text-[#25D366] hover:border-[#25D366] transition-all hover:scale-110">
              <MessageCircle className="w-7 h-7" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-white text-2xl font-bold mb-8">Liens Rapides</h3>
          <ul className="space-y-5">
            <li><Link to="/" className="text-gray-300 hover:text-electro-cyan transition-colors text-lg font-medium flex items-center gap-3"><ArrowRight className="w-5 h-5 text-electro-cyan/50" /> Accueil</Link></li>
            <li><Link to="/catalog" className="text-gray-300 hover:text-electro-cyan transition-colors text-lg font-medium flex items-center gap-3"><ArrowRight className="w-5 h-5 text-electro-cyan/50" /> Produits</Link></li>
            <li><Link to="/about" className="text-gray-300 hover:text-electro-cyan transition-colors text-lg font-medium flex items-center gap-3"><ArrowRight className="w-5 h-5 text-electro-cyan/50" /> À propos</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white text-2xl font-bold mb-8">Contact</h3>
          <ul className="space-y-6">
            <li className="flex items-start gap-4">
              <MapPin className="w-7 h-7 text-electro-cyan shrink-0 mt-0.5" />
              <span className="text-gray-300 text-lg">Casablanca, Maroc</span>
            </li>
            <li className="flex items-center gap-4">
              <Phone className="w-7 h-7 text-electro-cyan shrink-0" />
              <span className="text-gray-300 text-lg font-bold" dir="ltr">+212 6 12 34 56 78</span>
            </li>
            <li className="flex items-center gap-4">
              <Mail className="w-7 h-7 text-electro-cyan shrink-0" />
              <span className="text-gray-300 text-lg">contact@electrolink.ma</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto border-t border-electro-border pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-gray-400 text-lg font-medium">
          © 2026 <span className="text-white font-bold">ElectroLink</span>. Tous droits réservés.
        </p>
        <div className="flex items-center gap-10">
          <a href="#" className="text-gray-400 hover:text-electro-cyan text-lg font-medium transition-colors">Politique de confidentialité</a>
          <a href="#" className="text-gray-400 hover:text-electro-cyan text-lg font-medium transition-colors">Conditions de service</a>
        </div>
      </div>
    </footer>
  );
}