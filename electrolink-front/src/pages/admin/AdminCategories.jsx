import { useState, useEffect } from 'react';
// import axios from 'axios';
import axiosInstance from '../../axiosInstance';
import { Plus, Edit, Trash2, FolderTree, Image as ImageIcon, RefreshCw, AlertCircle, Sparkles, Layers } from 'lucide-react';
import CategoryFormModal from './components/CategoryFormModal';

// const API_URL = 'http://localhost:9090/api';

// ✅ Palette dial l'couleurs bach l'cartes ykounou mokhtalifin
const cardColors = [
  { border: 'border-cyan-500/30', glow: 'hover:shadow-cyan-500/20', icon: 'text-cyan-400', bg: 'bg-cyan-500/10' },
  { border: 'border-violet-500/30', glow: 'hover:shadow-violet-500/20', icon: 'text-violet-400', bg: 'bg-violet-500/10' },
  { border: 'border-pink-500/30', glow: 'hover:shadow-pink-500/20', icon: 'text-pink-400', bg: 'bg-pink-500/10' },
  { border: 'border-emerald-500/30', glow: 'hover:shadow-emerald-500/20', icon: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  { border: 'border-amber-500/30', glow: 'hover:shadow-amber-500/20', icon: 'text-amber-400', bg: 'bg-amber-500/10' },
  { border: 'border-blue-500/30', glow: 'hover:shadow-blue-500/20', icon: 'text-blue-400', bg: 'bg-blue-500/10' },
];

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchCategories = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await axiosInstance.get(`/categories`);
      setCategories(res.data);
    } catch (err) {
      setError('Impossible de charger les catégories.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCategories(); }, []);

  const openModal = (cat = null) => {
    setSelectedCategory(cat);
    setIsModalOpen(true);
  };

  const handleSave = async (payload) => {
    if (selectedCategory) {
      await axiosInstance.put(`/categories/${selectedCategory.id}`, payload);
    } else {
      await axiosInstance.post(`/categories`, payload);
    }
    await fetchCategories();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette catégorie ?')) return;
    try {
      await axiosInstance.delete(`/categories/${id}`);
      await fetchCategories();
    } catch (err) {
      alert(err.response?.data?.message || 'Impossible de supprimer cette catégorie.');
    }
  };

  return (
    <div className="space-y-8 pb-10">
      
      {/* HEADER + STATISTIQUES */}
      <div className="relative overflow-hidden rounded-3xl border border-electro-border bg-gradient-to-br from-[#11182B] via-[#101A30] to-[#1A153A] p-8 shadow-2xl">
        <div className="absolute -top-20 -right-10 w-64 h-64 rounded-full bg-cyan-400/10 blur-[80px]"></div>
        <div className="absolute -bottom-20 right-1/3 w-64 h-64 rounded-full bg-violet-500/10 blur-[80px]"></div>
        
        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
              <Sparkles size={14} /> ADMINISTRATION / CATÉGORIES
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-white">Gestion des catégories</h1>
            <p className="mt-3 max-w-xl text-base text-gray-400">Organisez vos produits dans des catégories claires et attrayantes.</p>
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            <button onClick={fetchCategories} className="flex items-center gap-2 rounded-xl border border-electro-border bg-[#0b0e19] px-5 py-3 text-sm font-semibold text-gray-300 transition hover:border-cyan-400 hover:text-white">
              <RefreshCw size={17} /> Actualiser
            </button>
            <button onClick={() => openModal()} className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-cyan-500/20 transition hover:opacity-90 hover:-translate-y-0.5">
              <Plus size={18} /> Ajouter une catégorie
            </button>
          </div>
        </div>

        {/* STATISTIQUES (Dynamique) */}
        <div className="mt-8 flex flex-wrap gap-4 relative z-10">
          <div className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-[#0b0e19]/60 border border-cyan-500/20 backdrop-blur-sm">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center">
              <FolderTree size={20} className="text-cyan-400" />
            </div>
            <div>
              <p className="text-2xl font-extrabold text-white">{categories.length}</p>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Catégories</p>
            </div>
          </div>

        </div>
      </div>

      {/* ERROR MESSAGE */}
      {error && (
        <div className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-red-400">
          <AlertCircle size={20} className="shrink-0" />
          <p className="text-sm font-semibold">{error}</p>
        </div>
      )}

      {/* GRID DIAL L'CATÉGORIES */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <RefreshCw size={30} className="animate-spin text-cyan-400" />
          <p className="mt-4 text-gray-400">Chargement...</p>
        </div>
      ) : categories.length === 0 ? (
        <div className="rounded-3xl border border-electro-border bg-[#11182B] p-10 text-center">
          <FolderTree size={40} className="mx-auto text-gray-500 mb-4" />
          <h3 className="text-lg font-bold text-white">Aucune catégorie</h3>
          <p className="text-gray-500 text-sm mt-2">Créez votre première catégorie pour organiser vos produits.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((cat, index) => {
            const color = cardColors[index % cardColors.length];

            return (
              <div 
                key={cat.id} 
                className={`group bg-[#11182B] border ${color.border} rounded-3xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${color.glow} flex flex-col`}
              >
                
                {/* L'IMAGE */}
                <div className="h-52 w-full relative overflow-hidden bg-[#0b0e19]">
                  {cat.imageUrl ? (
                    <>
                      <img 
                        src={cat.imageUrl} 
                        alt={cat.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#11182B] via-transparent to-transparent opacity-80"></div>
                    </>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-500">
                      <ImageIcon size={40} />
                    </div>
                  )}
                </div>

                {/* L'Contenu */}
                <div className="p-6 flex flex-col flex-grow relative -mt-6">
                  <div className={`w-12 h-12 rounded-xl ${color.bg} border ${color.border} flex items-center justify-center ${color.icon} mb-4 backdrop-blur-md bg-opacity-80`}>
                    <FolderTree size={24} />
                  </div>
                  
                  <h3 className="text-xl font-extrabold text-white mb-2">{cat.name}</h3>
                  <p className="text-sm text-gray-400 line-clamp-2 mb-6 flex-grow">
                    {cat.description || 'Explorez cette collection de produits.'}
                  </p>
                  
                  {/* Boutons */}
                  <div className="pt-4 border-t border-electro-border/50 flex items-center justify-between">
                    <button onClick={() => openModal(cat)} className="flex items-center gap-2 text-sm font-bold text-cyan-400 hover:text-cyan-300 transition">
                      <Edit size={16} /> Modifier
                    </button>
                    <button onClick={() => handleDelete(cat.id)} className="flex items-center gap-2 text-sm font-bold text-red-400 hover:text-red-300 transition">
                      <Trash2 size={16} /> Supprimer
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* MODAL */}
      <CategoryFormModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleSave} 
        category={selectedCategory} 
      />
    </div>
  );
}