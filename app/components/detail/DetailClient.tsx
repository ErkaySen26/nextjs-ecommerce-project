"use client";

import Image from "next/image";
import PageContainer from "../containers/PageContainer";
import Counter from "../general/Counter";
import { useEffect, useState } from "react";
import { Rating } from "@mui/material";
import Button from "../general/Button";
import Comment from "./Comment";
import Heading from "../general/Heading";
import AddReview from "./AddReview";
import UseCart from "@/hooks/useCart";

export type CardProductProps = {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  image: string;
  inStock: boolean;
};

const DetailClient = ({ product }: { product: any }) => {
  const { productCartQty, addToBasket, cartPrdcts } = UseCart();
  const [displayButton, setDisplayButton] = useState(false);
  const [reviews, setReviews] = useState(product?.reviews || []);
  const [loading, setLoading] = useState(false);

  const [cardProduct, setCardProduct] = useState<CardProductProps>({
    id: product.id,
    name: product.name,
    description: product.description,
    price: product.price,
    quantity: 1,
    image: product.image,
    inStock: product.inStock,
  });

  useEffect(() => {
    setDisplayButton(false);
    let controlDisplay: any = cartPrdcts?.findIndex(
      (cart) => cart.id == product.id
    );
    if (controlDisplay > -1) {
      setDisplayButton(true);
    }
  }, [cartPrdcts]);

  const increaseFunc = () => {
    if (cardProduct.quantity == 10) return;
    setCardProduct((prev) => ({ ...prev, quantity: prev.quantity + 1 }));
  };
  const decreaseFunc = () => {
    if (cardProduct.quantity == 1) return;
    setCardProduct((prev) => ({ ...prev, quantity: prev.quantity - 1 }));
  };

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/reviews/${product.id}`);
      if (response.ok) {
        const data = await response.json();
        setReviews(data);
      }
    } catch (error) {
      console.error("Error fetching reviews:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleReviewAdded = () => {
    fetchReviews();
  };

  let productRating =
    reviews?.length > 0
      ? reviews.reduce((acc: number, item: any) => acc + item.rating, 0) /
        reviews.length
      : 0;

  return (
    <div className="py-8 bg-gray-50 min-h-screen">
      <PageContainer>
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="block lg:flex">
            {/* Ürün Resmi */}
            <div className="lg:w-1/2 p-8">
              <div className="relative h-[300px] md:h-[500px] bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl overflow-hidden">
                <Image
                  src={product?.image}
                  fill
                  alt={product?.name}
                  className="object-contain hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>

            {/* Ürün Bilgileri */}
            <div className="lg:w-1/2 p-8 space-y-6">
              {/* Marka Badge */}
              <div className="inline-block bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
                {product?.brand}
              </div>

              {/* Ürün Adı */}
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                {product?.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <Rating
                  name="read-only"
                  value={productRating}
                  readOnly
                  size="small"
                />
                <span className="text-gray-600 text-sm">
                  ({reviews?.length || 0} değerlendirme)
                </span>
              </div>

              {/* Açıklama */}
              <p className="text-gray-600 leading-relaxed">
                {product?.description}
              </p>

              {/* Stok Durumu */}
              <div className="flex items-center gap-3">
                <span className="font-medium text-gray-700">Stok Durumu:</span>
                {product.inStock ? (
                  <div className="flex items-center gap-2 text-green-600">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="font-medium">Stokta Mevcut</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-red-600">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="font-medium">Stokta Bulunmuyor</span>
                  </div>
                )}
              </div>

              {/* Fiyat */}
              <div className="text-3xl font-bold text-orange-600">
                {product.price.toLocaleString("tr-TR")} ₺
              </div>

              {/* Sepet İşlemleri */}
              <div className="space-y-4 pt-4 border-t border-gray-200">
                {displayButton ? (
                  <div className="flex items-center gap-2 text-green-600">
                    <span>✓</span>
                    <span className="font-medium">Ürün sepetinizde mevcut</span>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <span className="font-medium text-gray-700">Adet:</span>
                      <Counter
                        increaseFunc={increaseFunc}
                        decreaseFunc={decreaseFunc}
                        cardProduct={cardProduct}
                      />
                    </div>
                    <Button
                      text="Sepete Ekle"
                      small={false}
                      onClick={() => addToBasket(cardProduct)}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <Heading text="Ürün Yorumları" />

          {/* Add Review Section */}
          <div className="mb-8">
            <AddReview
              productId={product.id}
              onReviewAdded={handleReviewAdded}
            />
          </div>

          {/* Reviews List */}
          <div>
            {loading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500 mx-auto"></div>
                <p className="mt-2 text-gray-600">Yorumlar yükleniyor...</p>
              </div>
            ) : reviews?.length > 0 ? (
              <div className="space-y-4">
                {reviews.map((prd: any) => (
                  <Comment key={prd.id} prd={prd} />
                ))}
              </div>
            ) : (
              <div className="text-center py-8 bg-gray-50 rounded-lg">
                <p className="text-gray-600">
                  Bu ürün için henüz yorum yapılmamış.
                </p>
                <p className="text-sm text-gray-500">İlk yorumu siz yapın!</p>
              </div>
            )}
          </div>
        </div>
      </PageContainer>
    </div>
  );
};

export default DetailClient;
