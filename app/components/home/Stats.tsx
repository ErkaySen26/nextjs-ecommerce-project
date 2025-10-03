import { products } from "@/utils/Products"

const Stats = () => {
  const totalProducts = products.length
  const totalReviews = products.reduce((acc, product) => acc + (product.reviews?.length || 0), 0)
  const avgRating = products
    .filter(p => p.reviews && p.reviews.length > 0)
    .reduce((acc, product) => {
      const productAvg = product.reviews.reduce((sum: number, review: any) => sum + review.rating, 0) / product.reviews.length
      return acc + productAvg
    }, 0) / products.filter(p => p.reviews && p.reviews.length > 0).length

  const stats = [
    {
      icon: "📱",
      number: totalProducts,
      label: "Ürün Çeşidi",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: "⭐",
      number: Math.round(avgRating * 10) / 10,
      label: "Ortalama Puan",
      color: "from-yellow-500 to-yellow-600"
    },
    {
      icon: "💬",
      number: totalReviews,
      label: "Müşteri Yorumu",
      color: "from-green-500 to-green-600"
    },
    {
      icon: "🚚",
      number: "24",
      label: "Saat İçinde Kargo",
      color: "from-purple-500 to-purple-600"
    }
  ]

  return (
    <div className="py-16 bg-gradient-to-r from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Neden Burada.com?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Binlerce mutlu müşterimizin tercihi olan platformumuzda en kaliteli ürünleri bulabilirsiniz
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${stat.color} rounded-full text-white text-2xl mb-4 shadow-lg`}>
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
              <div className="text-gray-600 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Stats
