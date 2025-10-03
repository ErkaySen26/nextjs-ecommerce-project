"use client"
import { products } from "@/utils/Products"
import ProductCard from "./ProductCard"
import Heading from "../general/Heading"

const FeaturedProducts = () => {
  // En yüksek puanlı ürünleri al
  const featuredProducts = products
    .filter(product => product.reviews && product.reviews.length > 0)
    .sort((a, b) => {
      const avgRatingA = a.reviews.reduce((acc: number, review: any) => acc + review.rating, 0) / a.reviews.length
      const avgRatingB = b.reviews.reduce((acc: number, review: any) => acc + review.rating, 0) / b.reviews.length
      return avgRatingB - avgRatingA
    })
    .slice(0, 3)

  if (featuredProducts.length === 0) return null

  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <Heading text="⭐ Öne Çıkan Ürünler" />
          <p className="text-gray-600 mt-2">En çok beğenilen ve yüksek puanlı ürünlerimiz</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProducts.map(product => (
            <div key={product.id} className="flex justify-center">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default FeaturedProducts
