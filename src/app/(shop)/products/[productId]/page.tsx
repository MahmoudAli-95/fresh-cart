import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import { getSingleproduct } from "@/services/products.service";
import ProductDetailsView from "@/components/Products/ProductDetailsView/ProductDetailsView";

interface ProductDetailsProps {
  params: Promise<{ productId: string }>;
}

async function ProductDetailsContent({ params }: ProductDetailsProps) {
  const { productId } = await params;

  if (!productId) {
    notFound();
  }

  const response = await getSingleproduct(productId);
  const product = response?.data;

  if (!product) {
    notFound();
  }

  return <ProductDetailsView product={product} />;
}

export default function ProductDetails(props: ProductDetailsProps) {
  return (
    <Suspense
      fallback={
        <div className="container mx-auto px-4 py-12 text-sm text-slate-500">
          Loading product details...
        </div>
      }
    >
      <ProductDetailsContent params={props.params} />
    </Suspense>
  );
}
