import { useState } from "react";
import Header from "../components/Header";
import BundleProductList from "../components/BundleProductList";
import ProductPickerModal from "../components/ProductPickerModal";

const OfferMainPage = () => {
  const DEFAULT_DISCOUNT = {
    value: 1,
    type: "FLAT",
  };
  const [products, setProducts] = useState([
    {
      id: "temp-1",
      name: "Select Product",
      variants: [],
      selectedVariants: [],
      showVariants: false,
      discountEnabled: false,
      discount: DEFAULT_DISCOUNT,
    },
  ]);

  const [editingIndex, setEditingIndex] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);

  const openPicker = (index) => {
    setEditingIndex(index);
    setEditingProduct(products[index]);
  };

  const onPickerConfirm = (selectedProducts) => {
    const updated = [
      ...products.slice(0, editingIndex),
      ...selectedProducts,
      ...products.slice(editingIndex + 1),
    ];

    setProducts(updated);
    setEditingIndex(null);
  };

  const toggleVariants = (index) => {
    setProducts((prev) => {
      const updated = [...prev];
      updated[index] = {
        ...updated[index],
        showVariants: !updated[index].showVariants,
      };
      return updated;
    });
  };

  const removeVariant = (productIndex, variantId) => {
    setProducts((prev) => {
      const updated = [...prev];

      const product = updated[productIndex];

      const newSelectedVariants = product.selectedVariants.filter(
        (id) => id !== variantId
      );

      updated[productIndex] = {
        ...product,
        selectedVariants: newSelectedVariants,
      };

      return updated;
    });
  };

  const enableDiscount = (index) => {
    setProducts((prev) => {
      const updated = [...prev];
      updated[index] = {
        ...updated[index],
        discountEnabled: true,
      };
      return updated;
    });
  };

  const updateProductDiscount = (index, discount) => {
    setProducts((prev) => {
      const updated = [...prev];
      const product = updated[index];
      updated[index] = {
        ...product,
        discount,
        variants: product.variants.map((v) => ({
          ...v,
          discount,
        })),
      };
      return updated;
    });
  };

  const updateVariantDiscount = (productIndex, variantId, discount) => {
    setProducts((prev) => {
      const updated = [...prev];
      const product = updated[productIndex];

      updated[productIndex] = {
        ...product,
        variants: product.variants.map((v) =>
          v.id === variantId ? { ...v, discount } : v
        ),
      };

      return updated;
    });
  };

  const addProduct = () => {
    setProducts((prev) => [
      ...prev,
      {
        id: `temp-${Date.now()}`,
        name: "Select Product",
        variants: [],
        selectedVariants: [],
        showVariants: false,
        discountEnabled: false,
        discount: {
          value: 0,
          type: "FLAT",
        },
      },
    ]);
  };

  return (
    <div className="offer-page">
      <Header />

      <BundleProductList
        products={products}
        setProducts={setProducts}
        onEdit={openPicker}
        onToggleVariants={toggleVariants}
        onAddProduct={addProduct}
        onRemoveVariant={removeVariant}
        onAddDiscount={enableDiscount}
        onDiscountChange={updateProductDiscount}
        onVariantDiscountChange={updateVariantDiscount}
      />

      {editingIndex !== null && (
        <ProductPickerModal
          existingProductIds={products
            .filter((_, i) => i !== editingIndex)
            .map((p) => p.id)}
          initialSelection={editingProduct}
          onClose={() => {
            setEditingIndex(null);
            setEditingProduct(null);
          }}
          onConfirm={onPickerConfirm}
        />
      )}
    </div>
  );
};

export default OfferMainPage;
