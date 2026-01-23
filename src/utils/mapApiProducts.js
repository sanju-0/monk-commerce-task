export const mapApiProducts = (apiProducts) => {
  return apiProducts.map(product => ({
    id: String(product.id),
    name: product.title,
    image: product.image?.src || "",
    variants: product.variants.map(v => ({
      id: String(v.id),
      name: v.title,
      price: Number(v.price),
      discount: { value: 0, type: "FLAT" }
    }))
  }));
};
