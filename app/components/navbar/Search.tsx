"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

const Search = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      router.push(`/?search=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      router.push("/");
    }
  };

  return (
    <>
      {/* Desktop Search */}
      <form
        onSubmit={handleSearch}
        className="hidden md:flex flex-1 max-w-2xl mx-8"
      >
        <div className="relative flex-1">
          <input
            className="w-full py-3 px-4 pr-12 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
            type="text"
            placeholder="iPhone, MacBook, Logitech... ara"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            🔍
          </div>
        </div>
        <button
          type="submit"
          className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white font-medium rounded-r-lg hover:from-orange-600 hover:to-red-600 transition-all duration-200 shadow-md hover:shadow-lg"
        >
          Ara
        </button>
      </form>

      {/* Mobile Search - Below navbar */}
      <div className="md:hidden w-full bg-white border-b border-gray-200 px-4 py-3">
        <form onSubmit={handleSearch} className="flex">
          <div className="relative flex-1">
            <input
              className="w-full py-2 px-4 pr-10 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white text-sm"
              type="text"
              placeholder="Ürün ara..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm">
              🔍
            </div>
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white font-medium rounded-r-lg hover:from-orange-600 hover:to-red-600 transition-all duration-200 text-sm"
          >
            Ara
          </button>
        </form>
      </div>
    </>
  );
};

export default Search;
