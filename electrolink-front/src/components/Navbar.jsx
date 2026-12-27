import { useState } from "react";
import { Search, Menu, X, MessageCircle, Lock } from "lucide-react"; //  Zid Lock
import { NavLink, Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim() !== "") {
      navigate(`/catalog?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-electro-bg/80 backdrop-blur-md border-b border-electro-border">
        <div className="max-w-[1400px] mx-auto px-6 h-32 flex items-center justify-between">
          
          
          <Link to="/" className="text-4xl font-bold text-white tracking-tight flex items-center gap-1">
            ElectroLink<span className="text-electro-cyan">.</span>
          </Link>

          
          <div className="hidden lg:flex items-center gap-14 text-lg text-gray-300 font-bold">
            <NavLink to="/" className={({ isActive }) => isActive ? "text-electro-cyan border-b-2 border-electro-cyan pb-1" : "hover:text-white transition-colors"}>Accueil</NavLink>
            <NavLink to="/catalog" className={({ isActive }) => isActive ? "text-electro-cyan border-b-2 border-electro-cyan pb-1" : "hover:text-white transition-colors"}>Catalogue</NavLink>
            <NavLink to="/about" className={({ isActive }) => isActive ? "text-electro-cyan border-b-2 border-electro-cyan pb-1" : "hover:text-white transition-colors"}>À propos</NavLink>
          </div>

          
          <div className="flex items-center gap-6">
            
            
            {isSearchOpen ? (
              <form onSubmit={handleSearch} className="relative hidden md:block">
                <input 
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher un produit..."
                  className="bg-electro-card border border-electro-border text-white px-5 py-3 rounded-full text-lg w-[400px] focus:outline-none focus:border-electro-cyan"
                  autoFocus
                />
                <button type="submit" className="absolute right-4 top-3.5">
                  <Search className="w-6 h-6 text-electro-cyan cursor-pointer hover:text-white" />
                </button>
                <X 
                  className="absolute right-14 top-3.5 w-6 h-6 text-gray-400 cursor-pointer hover:text-white" 
                  onClick={() => { setIsSearchOpen(false); setSearchQuery(""); }}
                />
              </form>
            ) : (
              <Search 
                className="w-8 h-8 text-gray-300 cursor-pointer hover:text-white transition-colors hidden md:block" 
                onClick={() => setIsSearchOpen(true)}
              />
            )}

            
            <a 
              href="https://wa.me/212612345678?text=Bonjour%2C%20je%20souhaite%20avoir%20des%20informations%20sur%20les%20produits%20ElectroLink." 
              target="_blank" 
              rel="noreferrer"
              className="hidden md:flex items-center gap-2 bg-[#25D366] text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-[#128C7E] transition-all shadow-[0_0_15px_rgba(37,211,102,0.4)]"
            >
              <MessageCircle className="w-6 h-6" /> WhatsApp
            </a>

            
            <Link 
              to="/admin/login" 
              title="Espace admin"
              className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-electro-card border border-electro-border text-gray-600 hover:text-electro-cyan hover:border-electro-cyan/50 transition-all opacity-40 hover:opacity-100"
            >
              <Lock className="w-4 h-4" />
            </Link>

            
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden text-white p-2"
            >
              <Menu className="w-8 h-8" />
            </button>
          </div>
        </div>
      </nav>

      
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-electro-bg/95 backdrop-blur-xl flex flex-col">
          
          
          <div className="flex items-center justify-between px-6 h-32 border-b border-electro-border">
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="text-3xl font-bold text-white">
              ElectroLink<span className="text-electro-cyan">.</span>
            </Link>
            <button onClick={() => setIsMobileMenuOpen(false)} className="text-white p-2">
              <X className="w-8 h-8" />
            </button>
          </div>

          
          <div className="flex-1 flex flex-col p-6 gap-4 mt-4">
            <NavLink 
              to="/" 
              onClick={() => setIsMobileMenuOpen(false)}
              className={({ isActive }) => `text-2xl font-bold p-4 rounded-2xl ${isActive ? "bg-electro-cyan/10 text-electro-cyan" : "text-white hover:bg-electro-card"}`}
            >
              Accueil
            </NavLink>
            <NavLink 
              to="/catalog" 
              onClick={() => setIsMobileMenuOpen(false)}
              className={({ isActive }) => `text-2xl font-bold p-4 rounded-2xl ${isActive ? "bg-electro-cyan/10 text-electro-cyan" : "text-white hover:bg-electro-card"}`}
            >
              Catalogue
            </NavLink>
            <NavLink 
              to="/about" 
              onClick={() => setIsMobileMenuOpen(false)}
              className={({ isActive }) => `text-2xl font-bold p-4 rounded-2xl ${isActive ? "bg-electro-cyan/10 text-electro-cyan" : "text-white hover:bg-electro-card"}`}
            >
              À propos
            </NavLink>

            
            <a 
              href="https://wa.me/212612345678" 
              target="_blank" 
              rel="noreferrer"
              className="mt-6 flex items-center justify-center gap-2 bg-[#25D366] text-white px-8 py-4 rounded-full text-xl font-bold shadow-lg"
            >
              <MessageCircle className="w-6 h-6" /> Contacter via WhatsApp
            </a>

            
            <Link 
              to="/admin/login" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-4 flex items-center justify-center gap-2 text-gray-600 hover:text-electro-cyan transition-all opacity-40 hover:opacity-100 text-sm"
            >
              <Lock className="w-4 h-4" /> Espace admin
            </Link>
          </div>
        </div>
      )}
    </>
  );
}