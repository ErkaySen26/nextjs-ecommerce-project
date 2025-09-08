import {
  FaInstagram,
  FaGithub,
  FaLinkedin,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="w-full bg-orange-700 text-slate-100 mt-10 pt-10 pb-4 px-4 md:px-16 shadow-inner border-t-4 border-orange-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo & Slogan */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3 mb-2">
            <Image
              src="/next.svg"
              alt="Logo"
              width={48}
              height={48}
              className="h-12 w-12"
            />
            <span className="text-2xl font-bold tracking-wide">NextShop</span>
          </div>
          <p className="text-sm opacity-90">
            En yeni ürünler, en iyi fırsatlar ve güvenli alışveriş deneyimi.
          </p>
          <div className="flex gap-3 mt-2">
            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/80 transition text-2xl"
            >
              <FaInstagram />
            </a>
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/80 transition text-2xl"
            >
              <FaGithub />
            </a>
            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/80 transition text-2xl"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>
        {/* Hızlı Linkler */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Hızlı Linkler</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/" className="hover:underline">
                Anasayfa
              </a>
            </li>
            <li>
              <a href="/products" className="hover:underline">
                Ürünler
              </a>
            </li>
            <li>
              <a href="/cart" className="hover:underline">
                Sepetim
              </a>
            </li>
            <li>
              <a href="/login" className="hover:underline">
                Giriş Yap
              </a>
            </li>
            <li>
              <a href="/register" className="hover:underline">
                Kayıt Ol
              </a>
            </li>
          </ul>
        </div>
        {/* İletişim Bilgileri */}
        <div>
          <h3 className="text-lg font-semibold mb-3">İletişim</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <FaMapMarkerAlt /> İstanbul, Türkiye
            </li>
            <li className="flex items-center gap-2">
              <FaPhoneAlt /> +90 555 555 55 55
            </li>
            <li className="flex items-center gap-2">
              <FaEnvelope /> info@nextshop.com
            </li>
          </ul>
        </div>
        {/* Güvenlik & Bilgilendirme */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Bilgilendirme</h3>
          <ul className="space-y-2 text-sm">
            <li>Güvenli ödeme altyapısı</li>
            <li>7/24 müşteri desteği</li>
            <li>Hızlı ve ücretsiz kargo</li>
            <li>Kolay iade ve değişim</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-8 border-t border-orange-500 pt-4 text-center text-sm opacity-80">
        © {new Date().getFullYear()} NextShop. Tüm hakları saklıdır.
      </div>
    </footer>
  );
};

export default Footer;
