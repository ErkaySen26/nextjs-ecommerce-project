"use client";
import textClip from "@/utils/TextClip";
import { Rating } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

const ProductCard = ({ product }: { product: any }) => {
  const router = useRouter();
  const [imageError, setImageError] = useState(false);

  let productRating =
    product?.reviews?.reduce((acc: number, item: any) => acc + item.rating, 0) /
    product?.reviews?.length;

  // Image URL'sini temizle ve fallback belirle
  const getImageSrc = (imageSrc: string) => {
    if (
      !imageSrc ||
      imageSrc.includes("via.placeholder.com") ||
      imageSrc.startsWith("/uploads/")
    ) {
      return "/placeholder-product.svg";
    }
    return imageSrc;
  };
  return (
    <div
      onClick={() => router.push(`product/${product.id}`)}
      className="group w-[280px] cursor-pointer flex flex-col bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 overflow-hidden"
    >
      <div className="relative h-[200px] bg-gradient-to-br from-gray-50 to-gray-100 p-4">
        <Image
          src={
            imageError ? "/placeholder-product.svg" : getImageSrc(product.image)
          }
          fill
          alt={product.name}
          className="object-contain group-hover:scale-105 transition-transform duration-300"
          onError={() => setImageError(true)}
        />
        {product.inStock ? (
          <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
            Stokta
          </div>
        ) : (
          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
            Tükendi
          </div>
        )}
      </div>
      <div className="p-4 space-y-3">
        <div className="text-gray-800 font-medium text-sm leading-5 h-10 overflow-hidden">
          {textClip(product.name)}
        </div>
        <div className="flex items-center justify-center">
          <Rating
            name="read-only"
            value={productRating || 0}
            readOnly
            size="small"
            sx={{
              "& .MuiRating-iconFilled": {
                color: "#f59e0b",
              },
            }}
          />
          <span className="text-xs text-gray-500 ml-1">
            ({product?.reviews?.length || 0})
          </span>
        </div>
        <div className="flex items-center justify-between">
          <div className="text-orange-600 font-bold text-xl">
            {product.price.toLocaleString("tr-TR")} ₺
          </div>
          <div className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
            {product.brand}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
