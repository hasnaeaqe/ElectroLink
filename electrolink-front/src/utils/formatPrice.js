// Affiche un prix au format français : 15999 -> "15 999", 499.5 -> "499,50"
export function formatPrice(price) {
  const value = Number(price);
  return value.toLocaleString('fr-FR', {
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
    maximumFractionDigits: 2,
  });
}
