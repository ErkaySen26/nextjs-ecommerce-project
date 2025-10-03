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
    <footer className="w-full bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-12">
          {/* Logo & Slogan */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-2 rounded-lg shadow-md">
                <span className="text-xl font-bold">Burada</span>
                <span className="text-sm font-normal">.com</span>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Teknolojinin en yeni ürünleri, en uygun fiyatlarla. Güvenli
              alışveriş, hızlı teslimat.
            </p>
            <div className="flex gap-4 mt-4">
              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-700 rounded-full hover:bg-orange-500 transition-all duration-300 transform hover:scale-110"
              >
                <FaInstagram size={20} />
              </a>
              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-700 rounded-full hover:bg-orange-500 transition-all duration-300 transform hover:scale-110"
              >
                <FaGithub size={20} />
              </a>
              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-700 rounded-full hover:bg-orange-500 transition-all duration-300 transform hover:scale-110"
              >
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>

          {/* Hızlı Linkler */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-orange-400">
              Hızlı Linkler
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="/"
                  className="text-gray-300 hover:text-orange-400 transition-colors duration-200 flex items-center gap-2"
                >
                  <span>🏠</span> Anasayfa
                </a>
              </li>
              <li>
                <a
                  href="/?category=Phone"
                  className="text-gray-300 hover:text-orange-400 transition-colors duration-200 flex items-center gap-2"
                >
                  <span>📱</span> Telefonlar
                </a>
              </li>
              <li>
                <a
                  href="/?category=Accessories"
                  className="text-gray-300 hover:text-orange-400 transition-colors duration-200 flex items-center gap-2"
                >
                  <span>⌨️</span> Aksesuarlar
                </a>
              </li>
              <li>
                <a
                  href="/cart"
                  className="text-gray-300 hover:text-orange-400 transition-colors duration-200 flex items-center gap-2"
                >
                  <span>🛒</span> Sepetim
                </a>
              </li>
              <li>
                <a
                  href="/login"
                  className="text-gray-300 hover:text-orange-400 transition-colors duration-200 flex items-center gap-2"
                >
                  <span>🔑</span> Giriş Yap
                </a>
              </li>
            </ul>
          </div>

          {/* İletişim Bilgileri */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-orange-400">
              İletişim
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3 text-gray-300">
                <div className="p-1 bg-gray-700 rounded">
                  <FaMapMarkerAlt size={14} />
                </div>
                İstanbul, Türkiye
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <div className="p-1 bg-gray-700 rounded">
                  <FaPhoneAlt size={14} />
                </div>
                +90 555 555 55 55
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <div className="p-1 bg-gray-700 rounded">
                  <FaEnvelope size={14} />
                </div>
                info@burada.com
              </li>
            </ul>
          </div>

          {/* Güvenlik & Bilgilendirme */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-orange-400">
              Avantajlarımız
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-gray-300">
                <span className="text-green-400">✓</span> Güvenli ödeme
                altyapısı
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <span className="text-green-400">✓</span> 7/24 müşteri desteği
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <span className="text-green-400">✓</span> Hızlı ve ücretsiz
                kargo
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <span className="text-green-400">✓</span> Kolay iade ve değişim
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 py-6 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Burada.com. Tüm hakları saklıdır.
            </div>
            <div className="flex gap-6 text-sm text-gray-400">
              <a
                href="#"
                className="hover:text-orange-400 transition-colors duration-200"
              >
                Gizlilik Politikası
              </a>
              <a
                href="#"
                className="hover:text-orange-400 transition-colors duration-200"
              >
                Kullanım Şartları
              </a>
              <a
                href="#"
                className="hover:text-orange-400 transition-colors duration-200"
              >
                KVKK
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
