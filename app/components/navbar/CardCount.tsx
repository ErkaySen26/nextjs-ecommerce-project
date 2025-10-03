"use client";
import UseCart from "@/hooks/useCart";
import { useRouter } from "next/navigation";
import { MdShoppingBasket } from "react-icons/md";
const CardCount = () => {
  const { cartPrdcts } = UseCart();
  const router = useRouter();
  return (
    <div
      onClick={() => router.push("/cart")}
      className="hidden md:flex relative cursor-pointer group p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
    >
      <MdShoppingBasket
        size="28"
        className="text-gray-700 group-hover:text-orange-600 transition-colors duration-200"
      />
      {cartPrdcts && cartPrdcts.length > 0 && (
        <div className="absolute -top-1 -right-1 text-xs bg-red-500 text-white min-w-5 h-5 flex items-center justify-center rounded-full px-1 animate-pulse">
          {cartPrdcts.length > 99 ? "99+" : cartPrdcts.length}
        </div>
      )}
    </div>
  );
};

export default CardCount;
