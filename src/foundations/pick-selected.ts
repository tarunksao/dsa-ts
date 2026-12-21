type Product = { id: string; name: string };
type Select = { productId: string };

export function pickSelected(products: Product[], selected: Select[]): Product[] {
  const selectedIds = new Set(selected.map((s) => s.productId));
  return products.filter((product) => selectedIds.has(product.id));
}