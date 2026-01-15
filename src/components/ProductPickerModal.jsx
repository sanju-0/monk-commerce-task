import { useEffect, useState } from "react";
import { STORE_PRODUCTS } from "../data/storeProducts";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";

const Page_Size = 10;

const ProductPickerModal = ({
  onClose,
  onConfirm,
  existingProductIds,
  initialSelection,
}) => {
  const buildInitialSelected = () => {
    if (!initialSelection) return {};

    const allVariantIds = initialSelection.variants.map((v) => v.id);

    return {
      [initialSelection.id]:
        initialSelection.selectedVariants.length === allVariantIds.length
          ? "ALL"
          : [...initialSelection.selectedVariants],
    };
  };

  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(buildInitialSelected);
  const [visibleCount, setVisibleCount] = useState(Page_Size);

  const filteredProducts = STORE_PRODUCTS.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  useEffect(() => {
    setVisibleCount(Page_Size);
  }, [search]);

  const toggleProduct = (product) => {
    if (existingProductIds.includes(product.id)) return;

    setSelected((prev) => {
      const copy = { ...prev };

      if (copy[product.id]) {
        delete copy[product.id];
      } else {
        copy[product.id] = "ALL";
      }

      return copy;
    });
  };

  const toggleVariant = (productId, variantId) => {
    setSelected((prev) => {
      const copy = { ...prev };
      const current = copy[productId];

      if (current === "ALL") {
        copy[productId] = [variantId];
      } else if (Array.isArray(current)) {
        copy[productId] = current.includes(variantId)
          ? current.filter((v) => v !== variantId)
          : [...current, variantId];

        if (copy[productId].length === 0) {
          delete copy[productId];
        }
      } else {
        copy[productId] = [variantId];
      }

      return copy;
    });
  };

  const handleConfirm = () => {
    const finalProducts = [];

    Object.entries(selected).forEach(([productId, value]) => {
      const product = STORE_PRODUCTS.find((p) => p.id === productId);
      if (!product) return;

      const selectedVariants =
        value === "ALL" ? product.variants.map((v) => v.id) : value;

      finalProducts.push({
        id: product.id,
        name: product.name,
        variants: product.variants,
        selectedVariants,
        showVariants: false,
      });
    });

    onConfirm(finalProducts);
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h3>Add products</h3>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </div>

        <input
          className="search-input"
          placeholder="Search products"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="picker-list">
          {filteredProducts.map((product) => {
            const disabled = existingProductIds.includes(product.id);
            const productSelected = selected[product.id] === "ALL";

            return (
              <div key={product.id} className="picker-product">
                <label>
                  <input
                    type="checkbox"
                    disabled={disabled}
                    checked={productSelected}
                    onChange={() => toggleProduct(product)}
                  />
                  <img src={product.image} alt="" />
                  {product.name}
                </label>

                {product.variants.map((variant) => {
                  const variantChecked =
                    selected[product.id] === "ALL" ||
                    selected[product.id]?.includes(variant.id);

                  return (
                    <div key={variant.id} className="variant-row">
                      <input
                        type="checkbox"
                        checked={variantChecked}
                        onChange={() => toggleVariant(product.id, variant.id)}
                      />
                      <span>{variant.name}</span>
                      <span>₹{variant.price}</span>
                    </div>
                  );
                })}
              </div>
            );
          })}
          {visibleCount < filteredProducts.length && (
            <div className="load-more-container"> Loading more...</div>
          )}
        </div>

        <div className="modal-footer">
          <span>{Object.keys(selected).length} products selected</span>
          <div>
            <button onClick={onClose}>Cancel</button>
            <button
              onClick={handleConfirm}
              disabled={Object.keys(selected).length === 0}
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPickerModal;
