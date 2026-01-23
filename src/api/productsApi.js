const BASE_URL = "https://stageapi.monkcommerce.app/task/products/search";

export const fetchProducts = async ({ search = "", page = 0, limit = 10 }) => {
  const res = await fetch(
    `${BASE_URL}?search=${search}&page=${page}&limit=${limit}`,
    {
      headers: {
        "x-api-key": "72njgfa948d9aS7gs5"
      }
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  return res.json();
};
