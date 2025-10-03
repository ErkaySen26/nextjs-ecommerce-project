import Heading from "../general/Heading";
import ProductCard from "./ProductCard";
import getProducts, { IProductParams } from "@/app/actions/getProducts";

interface ProductsProps {
  searchParams?: {
    search?: string;
    category?: string;
  };
}

const Products = async ({ searchParams }: ProductsProps) => {
  // Veritabanından ürünleri getir
  const products = await getProducts(searchParams as IProductParams);

  if (products.length == 0) {
    const message = searchParams?.search
      ? `"${searchParams.search}" için ürün bulunamadı`
      : searchParams?.category
      ? `${searchParams.category} kategorisinde ürün bulunamadı`
      : "Ürün Bulunmamakta";
    return (
      <div className="py-20 bg-gray-50 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-white rounded-xl shadow-lg p-12">
            <div className="text-6xl mb-6">🔍</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">{message}</h2>
            <p className="text-gray-600 mb-8">
              {searchParams?.search || searchParams?.category
                ? "Farklı arama terimleri veya kategoriler deneyebilirsiniz."
                : "Şu anda mağazamızda ürün bulunmamaktadır."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => (window.location.href = "/")}
                className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:from-orange-600 hover:to-red-600 transition-all duration-200 font-medium"
              >
                Ana Sayfaya Dön
              </button>
              <button
                onClick={() => (window.location.href = "/?category=Phone")}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-200 font-medium"
              >
                Telefonları İncele
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const headingText = searchParams?.search
    ? `"${searchParams.search}" için sonuçlar (${products.length})`
    : searchParams?.category
    ? `${searchParams.category} Kategorisi (${products.length})`
    : `Tüm Ürünler (${products.length})`;

  return (
    <div className="py-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Heading text={headingText} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8">
          {products.map((product: any) => (
            <div key={product.id} className="flex justify-center">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;
