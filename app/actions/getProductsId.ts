import { products } from './../../utils/Products';

interface IParams {
    productId?: string
}

export default async function getProductsId(params: IParams) {
    const { productId } = params;

    // Products.tsx dosyasından ürünü bul
    const product = products.find(p => p.id === productId);

    if (!product) {
        return null;
    }

    return product;
}