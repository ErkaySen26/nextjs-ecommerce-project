"use client";
import { useState } from "react";
import { RxHamburgerMenu } from "react-icons/rx";
import { AiOutlineClose } from "react-icons/ai";
import { useRouter } from "next/navigation";

const HamburgerMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const menuItems = [
    { name: "Anasayfa", path: "/" },
    { name: "Telefonlar", path: "/?category=Phone" },
    { name: "Aksesuarlar", path: "/?category=Accessories" },
    { name: "Saatler", path: "/?category=Watch" },
    { name: "Sepetim", path: "/cart" },
    { name: "Giriş Yap", path: "/login" },
  ];

  const handleMenuClick = (path: string) => {
    router.push(path);
    setIsOpen(false);
  };

  return (
    <>
      <div className="relative flex md:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
        >
          {isOpen ? (
            <AiOutlineClose size="24" className="text-gray-700" />
          ) : (
            <RxHamburgerMenu size="24" className="text-gray-700" />
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="fixed inset-0 bg-black bg-opacity-50"
            onClick={() => setIsOpen(false)}
          />
          <div className="fixed top-0 right-0 h-full w-80 bg-white shadow-xl transform transition-transform duration-300">
            <div className="p-6">
              <div className="flex justify-between items-center mb-8">
                <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-2 rounded-lg shadow-md">
                  <span className="text-lg font-bold">Burada</span>
                  <span className="text-sm font-normal">.com</span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-lg hover:bg-gray-100"
                >
                  <AiOutlineClose size="24" className="text-gray-700" />
                </button>
              </div>
              <nav className="space-y-4">
                {menuItems.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => handleMenuClick(item.path)}
                    className="w-full text-left px-4 py-3 rounded-lg hover:bg-orange-50 hover:text-orange-600 transition-colors duration-200 text-gray-700 font-medium"
                  >
                    {item.name}
                  </button>
                ))}
              </nav>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default HamburgerMenu;
