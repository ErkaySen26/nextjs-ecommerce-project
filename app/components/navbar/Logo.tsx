"use client";

import { useRouter } from "next/navigation";

const Logo = () => {
  const router = useRouter();
  return (
    <div
      onClick={() => router.push("/")}
      className="flex items-center cursor-pointer group"
    >
      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-2 rounded-lg shadow-md group-hover:shadow-lg transition-all duration-300 group-hover:scale-105">
        <span className="text-xl md:text-2xl font-bold">Burada</span>
        <span className="text-sm font-normal">.com</span>
      </div>
    </div>
  );
};

export default Logo;
