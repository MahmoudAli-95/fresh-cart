export async function getProducts() {
  const response = await fetch(
    "https://ecommerce.routemisr.com/api/v1/products",
  );

  if (!response.ok) {
    throw new Error(
      `${response.status} Something went wrong fetshing products`,
    );
  }

  return await response.json();
}

export async function getSingleproduct(productId: string) {
  const response = await fetch(
    `https://ecommerce.routemisr.com/api/v1/products/${productId}`,
  );

  if (!response.ok) {
    throw new Error(
      `${response.status} Something went wrong fetshing products`,
    );
  }

  return await response.json();
}
