import React from "react";
import { getProducts } from "@/services/products.service";
import { Product } from "@/interfaces/product.interface";
import { ProductsResponse } from "@/types/response.type";
import ProductCard from "@/components/shared/ProductCard/ProductCard";

export default async function Products() {
  "use cache";
  const products: ProductsResponse = await getProducts();
  const popular = products.data.filter((product) => product.sold >= 1000);

  return (
    <section className="py-10">
      {/* Header */}
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-2.5 mb-4 sm:mb-6">
          <span
            aria-hidden="true"
            className="w-1 h-6 sm:h-7 rounded-full bg-emerald-600 shrink-0"
          />
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
            Featured <span className="text-emerald-600">Products</span>
          </h2>
        </div>

        {/* products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
          {popular.length > 0 ? (
            popular.map((product: Product) => (
              <ProductCard key={product._id} product={product} />
            ))
          ) : (
            <p>No Products found</p>
          )}
        </div>
      </div>
    </section>
  );
}
