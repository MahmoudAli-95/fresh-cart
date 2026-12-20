export async function getBrands() {
  "use cache";
  const response = await fetch("https://ecommerce.routemisr.com/api/v1/brands");

  if (!response.ok) {
    throw new Error(
      `${response.status} Error Occurred while fetching categories`,
    );
  }

  return await response.json();
}
