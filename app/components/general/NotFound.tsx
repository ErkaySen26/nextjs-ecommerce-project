"use client"
import { useRouter } from "next/navigation"

interface NotFoundProps {
  title?: string
  message?: string
  showBackButton?: boolean
}

const NotFound = ({ 
  title = "Sayfa Bulunamadı", 
  message = "Aradığınız sayfa mevcut değil veya kaldırılmış olabilir.",
  showBackButton = true 
}: NotFoundProps) => {
  const router = useRouter()

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center p-8 max-w-md">
        <div className="text-8xl mb-6">😕</div>
        <h1 className="text-3xl font-bold text-gray-800 mb-4">{title}</h1>
        <p className="text-gray-600 mb-8 leading-relaxed">{message}</p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => router.push('/')}
            className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:from-orange-600 hover:to-red-600 transition-all duration-200 font-medium"
          >
            Ana Sayfaya Dön
          </button>
          
          {showBackButton && (
            <button 
              onClick={() => router.back()}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-200 font-medium"
            >
              Geri Dön
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default NotFound
