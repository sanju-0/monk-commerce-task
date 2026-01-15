// src/data/storeProducts.js
export const STORE_PRODUCTS = [
  {
    id: "p1",
    name: "Necklace",
    variants: [
      {
        id: "v1",
        name: "Necklace - 2 Peas",
        price: 1114,
        discount: { value: 0, type: "PERCENT" },
      },
      {
        id: "v2",
        name: "Necklace - 3 Peas",
        price: 1114,
        discount: { value: 0, type: "PERCENT" },
      },
      {
        id: "v3",
        name: "Necklace - 4 Peas",
        price: 1904,
        discount: { value: 0, type: "PERCENT" },
      },
    ],
    selectedVariants: ["v1", "v2", "v3"],
    showVariants: false,
    discountEnabled: false,
    discount: {
      value: 0,
      type: "FLAT",
    },
  },
  {
    id: "p2",
    name: "Product 3 options",
    image: "https://via.placeholder.com/40",
    variants: [
      {
        id: "v4",
        name: "S / RED / COTTON",
        price: 1234,
        discount: { value: 0, type: "PERCENT" },
      },
      {
        id: "v5",
        name: "S / RED / POLYESTER",
        price: 1234,
        discount: { value: 0, type: "PERCENT" },
      },
      {
        id: "v6",
        name: "S / GREEN / COTTON",
        price: 1234,
        discount: { value: 0, type: "PERCENT" },
      },
      {
        id: "v7",
        name: "S / GREEN / POLYESTER",
        price: 1234,
        discount: { value: 0, type: "PERCENT" },
      },
    ],
    selectedVariants: ["v4", "v5", "v6", "v7"],
    showVariants: false,
    discountEnabled: false,
    discount: {
      value: 0,
      type: "FLAT",
    },
  },
];
