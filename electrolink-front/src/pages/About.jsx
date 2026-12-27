import { ShieldCheck, Truck, MessageCircle, Star, CheckCircle2, Target, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="pt-40 pb-20">
      
      <section className="px-6 max-w-[1400px] mx-auto text-center mb-24">
        <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full border border-electro-border bg-electro-card text-base text-electro-cyan mb-6 font-bold">
          <span className="w-3 h-3 rounded-full bg-electro-cyan animate-pulse"></span>
          À PROPOS D'ELECTROLINK
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-white max-w-4xl mx-auto leading-tight mb-8">
          Votre Partenaire Tech <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-electro-cyan to-electro-blue">
            au Maroc.
          </span>
        </h1>
        
        <p className="text-gray-300 text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed font-medium mb-4">
          Depuis notre création, ElectroLink s'engage à fournir les meilleurs smartphones, AirPods, casques et accessoires originaux. 
          <span className="text-white font-bold"> Nous croyons que la technologie doit être accessible à tous,</span> avec une livraison rapide et un service client irréprochable.
        </p>
      </section>

      <section className="px-6 max-w-[1400px] mx-auto mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="relative rounded-3xl overflow-hidden border border-electro-border h-[400px] lg:h-[500px]">
            <img 
              src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=2026&auto=format&fit=crop" 
              alt="ElectroLink Tech" 
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-electro-bg via-transparent to-transparent"></div>
          </div>
          
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Notre Histoire</h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              L'aventure <span className="text-electro-cyan font-bold">ElectroLink</span> a commencé avec une idée simple : offrir des produits technologiques originaux à des prix compétitifs, avec une expérience d'achat simple et sécurisée pour les Marocains.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              Aujourd'hui, notre catalogue réunit smartphones, audio et accessoires. Vous choisissez votre produit en ligne, puis vous finalisez votre commande simplement sur WhatsApp.
            </p>
            
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-electro-cyan shrink-0" />
                <span className="text-gray-200 text-lg font-medium">Produits 100% authentiques et garantis</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-electro-cyan shrink-0" />
                <span className="text-gray-200 text-lg font-medium">Commande simple via WhatsApp</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-electro-cyan shrink-0" />
                <span className="text-gray-200 text-lg font-medium">Livraison partout au Maroc</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 max-w-[1400px] mx-auto mb-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Pourquoi Nous Choisir ?</h2>
          <p className="text-gray-400 text-lg">Des avantages exclusifs pour nos clients.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-gradient-to-b from-electro-card to-electro-bg border border-electro-border rounded-3xl p-8 hover:border-electro-cyan/50 hover:shadow-[0_0_30px_rgba(0,229,255,0.1)] transition-all group">
            <div className="w-16 h-16 rounded-2xl bg-electro-bg border border-electro-border flex items-center justify-center text-electro-cyan mb-6 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-extrabold text-white mb-3">100% Original</h3>
            <p className="text-gray-400 text-lg leading-relaxed">
              Tous nos produits sont originaux et scellés d'usine. Aucune contrefaçon, que des produits de qualité.
            </p>
          </div>

          <div className="bg-gradient-to-b from-electro-card to-electro-bg border border-electro-border rounded-3xl p-8 hover:border-electro-cyan/50 hover:shadow-[0_0_30px_rgba(0,229,255,0.1)] transition-all group">
            <div className="w-16 h-16 rounded-2xl bg-electro-bg border border-electro-border flex items-center justify-center text-electro-cyan mb-6 group-hover:scale-110 transition-transform">
              <Truck className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-extrabold text-white mb-3">Livraison Rapide</h3>
            <p className="text-gray-400 text-lg leading-relaxed">
              Nous livrons partout au Maroc en un temps record. Votre commande est confirmée via WhatsApp avant l'expédition.
            </p>
          </div>

          <div className="bg-gradient-to-b from-electro-card to-electro-bg border border-electro-border rounded-3xl p-8 hover:border-electro-cyan/50 hover:shadow-[0_0_30px_rgba(0,229,255,0.1)] transition-all group">
            <div className="w-16 h-16 rounded-2xl bg-electro-bg border border-electro-border flex items-center justify-center text-electro-cyan mb-6 group-hover:scale-110 transition-transform">
              <MessageCircle className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-extrabold text-white mb-3">Support WhatsApp</h3>
            <p className="text-gray-400 text-lg leading-relaxed">
              Posez vos questions directement sur WhatsApp et recevez un conseil avant de commander.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 max-w-[1400px] mx-auto mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-electro-card border border-electro-border rounded-3xl p-10 hover:border-electro-cyan/50 transition-all">
            <Target className="w-12 h-12 text-electro-cyan mb-6" />
            <h3 className="text-3xl font-extrabold text-white mb-4">Notre Mission</h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              Rendre la technologie de pointe accessible à tous les Marocains, en proposant des produits originaux à des prix justes, avec un service client exceptionnel.
            </p>
          </div>
          <div className="bg-electro-card border border-electro-border rounded-3xl p-10 hover:border-electro-cyan/50 transition-all">
            <Heart className="w-12 h-12 text-electro-cyan mb-6" />
            <h3 className="text-3xl font-extrabold text-white mb-4">Notre Engagement</h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              Nous nous engageons à offrir une expérience d'achat transparente et sécurisée. Chaque commande est traitée avec soin et confirmée personnellement via WhatsApp.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 max-w-[1400px] mx-auto mb-24">
        <div className="bg-gradient-to-r from-electro-card to-electro-bg border border-electro-border rounded-3xl p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-xl md:text-4xl font-extrabold text-electro-cyan mb-2">100%</p>
              <p className="text-gray-400 text-lg font-bold">Produits originaux</p>
            </div>
            <div>
              <p className="text-xl md:text-4xl font-extrabold text-electro-cyan mb-2">Maroc</p>
              <p className="text-gray-400 text-lg font-bold">Livraison partout</p>
            </div>
            <div>
              <p className="text-xl md:text-4xl font-extrabold text-electro-cyan mb-2">WhatsApp</p>
              <p className="text-gray-400 text-lg font-bold">Commande directe</p>
            </div>
            <div>
              <p className="text-xl md:text-4xl font-extrabold text-electro-cyan mb-2">MAD</p>
              <p className="text-gray-400 text-lg font-bold">Prix affichés clairement</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 max-w-[1400px] mx-auto text-center">
        <div className="bg-gradient-to-r from-electro-card to-electro-bg border border-electro-border rounded-3xl p-12">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Prêt à Commander ?</h2>
          <p className="text-gray-400 text-xl mb-10 max-w-2xl mx-auto">
            Découvrez notre catalogue de produits tech originaux et commandez directement via WhatsApp.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/catalog" 
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-electro-blue to-electro-cyan text-white px-10 py-4 rounded-full text-xl font-extrabold hover:opacity-90 transition-all shadow-[0_0_20px_rgba(0,229,255,0.4)]"
            >
              Voir le Catalogue
            </Link>
            <a 
              href="https://wa.me/212612345678" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-electro-border bg-electro-card text-white px-10 py-4 rounded-full text-xl font-extrabold hover:bg-electro-border transition"
            >
              <MessageCircle className="w-6 h-6" /> Contactez-nous
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}