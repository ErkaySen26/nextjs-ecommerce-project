import { products } from './../../utils/Products';

export interface IProductParams{
    category?: string | null
    search?: string | null
}

export default async function getProducts(params: IProductParams) {
    try {
        const { category, search } = params;

        let filteredProducts = [...products];

        // Kategori filtresi
        if (category) {
            filteredProducts = filteredProducts.filter(product =>
                product.category === category
            );
        }

        // Arama filtresi
        if (search) {
            const searchTerm = search.toLowerCase();
            filteredProducts = filteredProducts.filter(product =>
                product.name.toLowerCase().includes(searchTerm) ||
                product.description.toLowerCase().includes(searchTerm) ||
                product.brand.toLowerCase().includes(searchTerm)
            );
        }

        return filteredProducts;
    } catch (error: any) {
        throw new Error(error)
    }
}