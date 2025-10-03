import DetailClient from "@/app/components/detail/DetailClient";
import getProductsId from "@/app/actions/getProductsId";
import NotFound from "@/app/components/general/NotFound";
import React from "react";

type DetailProps = {
  productId?: string;
};

const Detail = async ({ params }: { params: DetailProps }) => {
  const { productId } = params;

  const product = await getProductsId({ productId });

  if (!product) {
    return (
      <NotFound
        title="Ürün Bulunamadı"
        message="Aradığınız ürün mevcut değil veya kaldırılmış olabilir. Ana sayfadan diğer ürünleri inceleyebilirsiniz."
      />
    );
  }

  return (
    <div>
      <DetailClient product={product} />
    </div>
  );
};

export default Detail;
