import Banner from "./components/home/Banner";
import Category from "./components/home/Category";
import Products from "./components/home/Products";
import FeaturedProducts from "./components/home/FeaturedProducts";
import Stats from "./components/home/Stats";

interface HomeProps {
  searchParams: {
    search?: string;
    category?: string;
  };
}

// Ana sayfa dynamic çünkü searchParams kullanıyor
export const dynamic = "force-dynamic";

export default function Home({ searchParams }: HomeProps) {
  // Eğer arama veya kategori filtresi varsa, sadece ürünleri göster
  const isFiltered = searchParams?.search || searchParams?.category;

  return (
    <div>
      <Category />
      <Banner />
      {!isFiltered && <FeaturedProducts />}
      {!isFiltered && <Stats />}
      <Products searchParams={searchParams} />
    </div>
  );
}
