import { useEffect, useState } from 'react';
import { Plus, Edit, X, FolderTree, Image as ImageIcon, CheckCircle2, RefreshCw, AlertCircle } from 'lucide-react';

const initialFormData = { name: '', description: '', imageUrl: '' };

export default function CategoryFormModal({ isOpen, onClose, onSave, category }) {
  const [formData, setFormData] = useState(initialFormData);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setError('');
    if (category) {
      setFormData({
        name: category.name || '',
        description: category.description || '',
        imageUrl: category.imageUrl || ''
      });
    } else {
      setFormData(initialFormData);
    }
  }, [isOpen, category]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name.trim()) {
      setError('Le nom de la catégorie est obligatoire.');
      return;
    }

    const payload = {
      name: formData.name.trim(),
      description: formData.description.trim(),
      imageUrl: formData.imageUrl.trim()
    };

    try {
      setSaving(true);
      await onSave(payload);
      onClose();
    } catch (err) {
      console.error('Save error:', err);
      setError(err.response?.data?.message || "Une erreur est survenue.");
    } finally {
      setSaving(false);
    }
  };

  const inputClass = 'w-full rounded-xl border border-electro-border bg-electro-bg px-4 py-3 text-base font-semibold text-white placeholder:text-gray-500 placeholder:font-normal outline-none transition focus:border-electro-cyan focus:ring-2 focus:ring-electro-cyan/20';
  const labelClass = 'mb-2 block text-sm font-bold text-gray-100';

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4" onMouseDown={(e) => { if (e.target === e.currentTarget && !saving) onClose(); }}>
      <div className="w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-3xl border border-electro-border bg-[#11182B] shadow-2xl shadow-black/50">
        
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-electro-border bg-[#11182B] p-6">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-electro-cyan/10 p-3 text-electro-cyan">
              {category ? <Edit size={23} /> : <Plus size={23} />}
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-white md:text-2xl">
                {category ? 'Modifier la catégorie' : 'Nouvelle catégorie'}
              </h2>
              <p className="mt-1 text-sm font-medium text-gray-400">
                {category ? 'Mettez à jour les informations.' : 'Créez une nouvelle catégorie.'}
              </p>
            </div>
          </div>
          <button type="button" onClick={onClose} disabled={saving} className="rounded-xl p-2 text-gray-400 transition hover:bg-electro-bg hover:text-white disabled:opacity-50">
            <X size={23} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 p-6">
          {error && (
            <div className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-red-400">
              <AlertCircle size={19} className="shrink-0" />
              <p className="text-sm font-semibold">{error}</p>
            </div>
          )}

          <section>
            <div className="mb-4 flex items-center gap-2">
              <FolderTree size={19} className="text-electro-cyan" />
              <h3 className="text-base font-extrabold text-white">Informations générales</h3>
            </div>

            <div className="space-y-4">
              <div>
                <label className={labelClass}>Nom de la catégorie *</label>
                <input required autoFocus name="name" type="text" value={formData.name} onChange={handleChange} placeholder="Ex : Smartphones..." className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Description</label>
                <textarea name="description" rows="3" value={formData.description} onChange={handleChange} placeholder="Décrivez la catégorie..." className={inputClass} />
              </div>
            </div>
          </section>

          <section>
            <div className="mb-4 flex items-center gap-2">
              <ImageIcon size={19} className="text-violet-400" />
              <h3 className="text-base font-extrabold text-white">Image de la catégorie</h3>
            </div>
            <label className={labelClass}>URL de l'image</label>
            <input type="url" name="imageUrl" value={formData.imageUrl} onChange={handleChange} placeholder="https://example.com/image.jpg" className={`${inputClass} focus:border-violet-400`} />
            
            {formData.imageUrl && (
              <div className="mt-4 flex items-center gap-4 rounded-xl border border-electro-border bg-electro-bg p-3">
                <img src={formData.imageUrl} alt="Aperçu" className="h-20 w-20 rounded-lg bg-white object-cover" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                <div>
                  <p className="text-sm font-bold text-white">Aperçu de l'image</p>
                  <p className="mt-1 text-sm font-medium text-gray-400">Vérifiez que le lien est accessible.</p>
                </div>
              </div>
            )}
          </section>

          <div className="flex flex-col-reverse gap-3 border-t border-electro-border pt-5 sm:flex-row">
            <button type="button" onClick={onClose} disabled={saving} className="flex-1 rounded-xl border border-electro-border py-3.5 font-bold text-gray-200 transition hover:bg-electro-bg disabled:opacity-50">Annuler</button>
            <button type="submit" disabled={saving} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-electro-cyan py-3.5 font-extrabold text-electro-bg transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-50">
              {saving ? <><RefreshCw size={18} className="animate-spin" /> Enregistrement...</> : <><CheckCircle2 size={18} /> {category ? 'Enregistrer' : 'Créer'}</>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}