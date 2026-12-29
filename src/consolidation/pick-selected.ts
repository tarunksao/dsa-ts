type Product = {id: string, name: string};
type Selection = {productId: string}; // Selection is already used is some library

export function pickSelected (products: Product[], selected: Selection[]) : Product[] {
    const selectedIds = new Set<string>(selected.map(s => s.productId));
    return products.filter((p) => selectedIds.has(p.id));
}