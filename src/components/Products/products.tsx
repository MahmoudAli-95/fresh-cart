// import React from "react";
// import { getProducts } from "@/services/products.service";
// import { Product } from "@/interfaces/product.interface";
// import { ProductsResponse } from "@/types/response.type";
// import ProductCard from "../shared/ProductCard/ProductCard";

// export default async function Products() {
//   const products: ProductsResponse = await getProducts();

//   return (
//     <section className="py-10">
//       <div className="container mx-auto px-4">
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
//           {products.data.map((product: Product) => (
//             <ProductCard key={product._id} product={product} />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
