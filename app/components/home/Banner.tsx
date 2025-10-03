import Image from "next/image";

const Banner = () => {
  return (
    <div className="relative h-[400px] bg-gradient-to-r from-orange-600 via-orange-500 to-red-500 flex items-center justify-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-fade-in">
          Burada.com
        </h1>
        <p className="text-lg md:text-xl mb-8 opacity-90 animate-fade-in-delay">
          En yeni teknoloji ürünleri, en uygun fiyatlarla
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3 border border-white/30">
            <span className="text-sm font-medium">✨ Ücretsiz Kargo</span>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3 border border-white/30">
            <span className="text-sm font-medium">🚀 Hızlı Teslimat</span>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3 border border-white/30">
            <span className="text-sm font-medium">🔒 Güvenli Ödeme</span>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-bounce-slow"></div>
      <div className="absolute bottom-10 right-10 w-16 h-16 bg-white/10 rounded-full animate-bounce-slow-delay"></div>
      <div className="absolute top-1/2 left-20 w-8 h-8 bg-white/20 rounded-full animate-pulse"></div>
    </div>
  );
};

export default Banner;
