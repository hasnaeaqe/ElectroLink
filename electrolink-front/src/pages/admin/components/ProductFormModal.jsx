import { useEffect, useState } from 'react';
import {
  Plus,
  Edit,
  X,
  Package,
  FolderTree,
  Image as ImageIcon,
  Eye,
  CheckCircle2,
  RefreshCw,
  AlertCircle,
  ChevronDown,
  DollarSign
} from 'lucide-react';

const initialFormData = {
  name: '',
  brand: '',
  price: '',
  stockQuantity: '',
  description: '',
  specifications: '',
  imageUrl: '',
  categoryId: ''
};

export default function ProductFormModal({
  isOpen,
  onClose,
  onSave,
  product,
  categories = []
}) {
  const [formData, setFormData] = useState(initialFormData);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;

    setError('');

    if (product) {
      setFormData({
        name: product.name || '',
        brand: product.brand || '',
        price: product.price ?? '',
        stockQuantity: product.stockQuantity ?? 0,
        description: product.description || '',
        specifications: product.specifications || '',
        imageUrl: product.imageUrl || '',
        categoryId: product.category?.id
          ? String(product.category.id)
          : ''
      });
    } else {
      setFormData(initialFormData);
    }
  }, [isOpen, product]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Passer au champ suivant avec la touche Entrée
  const handleEnterNavigation = (e) => {
    if (e.key !== 'Enter') return;

    // Dans la description, Entrée ajoute une nouvelle ligne
    if (e.target.tagName === 'TEXTAREA') return;

    // Éviter la soumission automatique du formulaire
    e.preventDefault();

    const form = e.currentTarget;

    const fields = Array.from(
      form.querySelectorAll(
        'input:not([type="hidden"]), select, textarea'
      )
    ).filter((field) => !field.disabled);

    const currentIndex = fields.indexOf(e.target);
    const nextField = fields[currentIndex + 1];

    if (nextField) {
      nextField.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const price = Number(formData.price);

    if (!formData.name.trim()) {
      setError('Le nom du produit est obligatoire.');
      return;
    }

    if (!formData.categoryId) {
      setError('Veuillez sélectionner une catégorie.');
      return;
    }

    if (
      formData.price === '' ||
      !Number.isFinite(price) ||
      price < 0
    ) {
      setError('Veuillez saisir un prix valide.');
      return;
    }

    const stockQuantity = Number(formData.stockQuantity);

    if (
      formData.stockQuantity === '' ||
      !Number.isInteger(stockQuantity) ||
      stockQuantity < 0
    ) {
      setError('Veuillez saisir un stock valide (nombre entier, 0 ou plus).');
      return;
    }

    const payload = {
      name: formData.name.trim(),
      brand: formData.brand.trim(),
      price,
      stockQuantity,
      description: formData.description.trim(),
      specifications: formData.specifications.trim(),
      imageUrl: formData.imageUrl.trim(),
      category: {
        id: Number(formData.categoryId)
      }
    };

    try {
      setSaving(true);
      await onSave(payload);
      onClose();
    } catch (err) {
      console.error('Save error:', err);

      setError(
        err.response?.data?.message ||
        "Une erreur est survenue lors de l'enregistrement."
      );
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    'w-full rounded-xl border border-electro-border bg-electro-bg px-4 py-3 text-base font-semibold text-white placeholder:text-gray-500 placeholder:font-normal outline-none transition focus:border-electro-cyan focus:ring-2 focus:ring-electro-cyan/20';

  const labelClass =
    'mb-2 block text-sm font-bold text-gray-100';

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !saving) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-3xl border border-electro-border bg-[#11182B] shadow-2xl shadow-black/50">

        {/* HEADER */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-electro-border bg-[#11182B] p-6">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-electro-cyan/10 p-3 text-electro-cyan">
              {product ? <Edit size={23} /> : <Plus size={23} />}
            </div>

            <div>
              <h2 className="text-xl font-extrabold text-white md:text-2xl">
                {product ? 'Modifier le produit' : 'Nouveau produit'}
              </h2>

              <p className="mt-1 text-sm font-medium text-gray-400">
                {product
                  ? 'Mettez à jour les informations du produit.'
                  : 'Ajoutez un nouveau produit à votre catalogue.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="rounded-xl p-2 text-gray-400 transition hover:bg-electro-bg hover:text-white disabled:opacity-50"
          >
            <X size={23} />
          </button>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          onKeyDown={handleEnterNavigation}
          className="space-y-6 p-6"
        >
          {error && (
            <div className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-red-400">
              <AlertCircle size={19} className="shrink-0" />
              <p className="text-sm font-semibold">{error}</p>
            </div>
          )}

          {/* GENERAL INFORMATION */}
          <section>
            <div className="mb-4 flex items-center gap-2">
              <Package size={19} className="text-electro-cyan" />
              <h3 className="text-base font-extrabold text-white">
                Informations générales
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

              {/* PRODUCT NAME */}
              <div className="md:col-span-2">
                <label className={labelClass}>
                  Nom du produit *
                </label>

                <input
                  required
                  autoFocus
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Ex : Smartphone Galaxy..."
                  className={inputClass}
                />
              </div>

              {/* BRAND */}
              <div>
                <label className={labelClass}>
                  Marque
                </label>

                <input
                  name="brand"
                  type="text"
                  value={formData.brand}
                  onChange={handleChange}
                  placeholder="Ex : Samsung, Apple..."
                  className={inputClass}
                />
              </div>

              {/* PRICE */}
              <div>
                <label className={labelClass}>
                  Prix (MAD) *
                </label>

                <div className="relative">
                  <DollarSign
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    required
                    min="0"
                    step="0.01"
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="0.00"
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </div>

              {/* STOCK */}
              <div className="md:col-span-2">
                <label className={labelClass}>
                  Quantité en stock *
                </label>

                <input
                  required
                  min="0"
                  step="1"
                  type="number"
                  name="stockQuantity"
                  value={formData.stockQuantity}
                  onChange={handleChange}
                  placeholder="0"
                  className={inputClass}
                />
              </div>

              {/* CATEGORY */}
              <div className="md:col-span-2">
                <label className={labelClass}>
                  Catégorie *
                </label>

                <div className="relative">
                  <FolderTree
                    size={17}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <select
                    required
                    name="categoryId"
                    value={formData.categoryId}
                    onChange={handleChange}
                    className={`${inputClass} appearance-none pl-11 pr-10`}
                  >
                    <option value="">
                      Sélectionner une catégorie
                    </option>

                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>

                  <ChevronDown
                    size={17}
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                </div>

                {categories.length === 0 && (
                  <p className="mt-2 text-sm font-semibold text-amber-400">
                    Créez d'abord une catégorie pour ajouter un produit.
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* IMAGE */}
          <section>
            <div className="mb-4 flex items-center gap-2">
              <ImageIcon size={19} className="text-violet-400" />
              <h3 className="text-base font-extrabold text-white">
                Image du produit
              </h3>
            </div>

            <label className={labelClass}>
              URL de l'image
            </label>

            <input
              type="url"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className={`${inputClass} focus:border-violet-400`}
            />

            {formData.imageUrl && (
              <div className="mt-4 flex items-center gap-4 rounded-xl border border-electro-border bg-electro-bg p-3">
                <img
                  src={formData.imageUrl}
                  alt="Aperçu du produit"
                  className="h-20 w-20 rounded-lg bg-white object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />

                <div>
                  <p className="text-sm font-bold text-white">
                    Aperçu de l'image
                  </p>

                  <p className="mt-1 text-sm font-medium text-gray-400">
                    Vérifiez que le lien est accessible.
                  </p>
                </div>
              </div>
            )}
          </section>

          {/* DESCRIPTION */}
          <section>
            <div className="mb-4 flex items-center gap-2">
              <Eye size={19} className="text-pink-400" />
              <h3 className="text-base font-extrabold text-white">
                Description
              </h3>
            </div>

            <textarea
              name="description"
              rows="5"
              value={formData.description}
              onChange={handleChange}
              placeholder="Décrivez les caractéristiques et les avantages du produit..."
              className="w-full resize-y rounded-xl border border-electro-border bg-electro-bg px-4 py-3 text-base font-medium text-white placeholder:text-gray-500 placeholder:font-normal outline-none transition focus:border-electro-cyan focus:ring-2 focus:ring-electro-cyan/20"
            />
          </section>

          {/* SPECIFICATIONS */}
          <section>
            <div className="mb-4 flex items-center gap-2">
              <CheckCircle2 size={19} className="text-electro-cyan" />
              <h3 className="text-base font-extrabold text-white">
                Spécifications
              </h3>
            </div>

            <textarea
              name="specifications"
              rows="4"
              value={formData.specifications}
              onChange={handleChange}
              placeholder="Une spécification par ligne, ex : 256 Go de stockage"
              className="w-full resize-y rounded-xl border border-electro-border bg-electro-bg px-4 py-3 text-base font-medium text-white placeholder:text-gray-500 placeholder:font-normal outline-none transition focus:border-electro-cyan focus:ring-2 focus:ring-electro-cyan/20"
            />
          </section>

          {/* BUTTONS */}
          <div className="flex flex-col-reverse gap-3 border-t border-electro-border pt-5 sm:flex-row">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="flex-1 rounded-xl border border-electro-border py-3.5 font-bold text-gray-200 transition hover:bg-electro-bg disabled:opacity-50"
            >
              Annuler
            </button>

            <button
              type="submit"
              disabled={saving || categories.length === 0}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-electro-cyan py-3.5 font-extrabold text-electro-bg transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? (
                <>
                  <RefreshCw size={18} className="animate-spin" />
                  Enregistrement...
                </>
              ) : (
                <>
                  <CheckCircle2 size={18} />
                  {product
                    ? 'Enregistrer les modifications'
                    : 'Créer le produit'}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}