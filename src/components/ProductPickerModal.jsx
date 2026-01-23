import { useEffect, useState } from "react";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import { fetchProducts } from "../api/productsApi";
import { mapApiProducts } from "../utils/mapApiProducts";

const PAGE_SIZE = 10;

const ProductPickerModal = ({
  onClose,
  onConfirm,
  existingProductIds = [],
  initialSelection,
}) => {

  const buildInitialSelected = () => {
    if (
      !initialSelection ||
      !initialSelection.variants ||
      !Array.isArray(initialSelection.selectedVariants)
    ) {
      return {};
    }

    const allVariantIds = initialSelection.variants.map(v => v.id);

    return {
      [initialSelection.id]:
        initialSelection.selectedVariants.length === allVariantIds.length
          ? "ALL"
          : [...initialSelection.selectedVariants],
    };
  };

  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(buildInitialSelected);

  const [products, setProducts] = useState([]);   // API PRODUCTS
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  const loadProducts = async (reset = false) => {
    if (loading) return;

    setLoading(true);

    try {
      const currentPage = reset ? 0 : page;

      const response = await fetchProducts({
        search,
        page: currentPage,
        limit: PAGE_SIZE,
      });

      const mappedProducts = mapApiProducts(response);

      setProducts(prev =>
        reset ? mappedProducts : [...prev, ...mappedProducts]
      );

      setPage(currentPage + 1);

      if (response.length < PAGE_SIZE) {
        setHasMore(false);
      }
    } catch (err) {
      console.error("Failed to load products", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setPage(0);
    setHasMore(true);
    loadProducts(true);
  }, [search]);

  const handleScroll = (e) => {
    const { scrollTop, scrollHeight, clientHeight } = e.target;

    if (
      scrollTop + clientHeight >= scrollHeight - 5 &&
      hasMore &&
      !loading
    ) {
      loadProducts();
    }
  };

  const toggleProduct = (product) => {
    if (existingProductIds.includes(product.id)) return;

    setSelected(prev => {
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
    setSelected(prev => {
      const copy = { ...prev };
      const current = copy[productId];

      if (current === "ALL") {
        copy[productId] = [variantId];
      } else if (Array.isArray(current)) {
        copy[productId] = current.includes(variantId)
          ? current.filter(v => v !== variantId)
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
      const product = products.find(p => p.id === productId);
      if (!product) return;

      const selectedVariants =
        value === "ALL"
          ? product.variants.map(v => v.id)
          : value;

      finalProducts.push({
        id: product.id,
        name: product.name,
        variants: product.variants,
        selectedVariants,
        showVariants: false,
        discountEnabled: false,
        discount: { value: 0, type: "FLAT" },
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

        <div className="picker-list" onScroll={handleScroll}>
          {products.map(product => {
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

                {product.variants.map(variant => {
                  const variantChecked =
                    selected[product.id] === "ALL" ||
                    selected[product.id]?.includes(variant.id);

                  return (
                    <div key={variant.id} className="variant-row">
                      <input
                        type="checkbox"
                        checked={variantChecked}
                        onChange={() =>
                          toggleVariant(product.id, variant.id)
                        }
                      />
                      <span>{variant.name}</span>
                      <span>₹{variant.price}</span>
                    </div>
                  );
                })}
              </div>
            );
          })}

          {loading && (
            <div className="load-more-container">
              Loading more…
            </div>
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
