const numberFormatter = new Intl.NumberFormat('id-ID');

export function formatCurrency(value) {
  return `NT$ ${numberFormatter.format(value)}`;
}
