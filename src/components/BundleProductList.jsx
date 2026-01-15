import BundleProductRow from "./BundleProductRow";
import VariantList from "./VariantList";
import { Reorder } from "framer-motion";

const BundleProductList = ({
  products,
  setProducts,
  onEdit,
  onToggleVariants,
  onAddProduct,
  onRemoveVariant,
  onAddDiscount,
  onDiscountChange,
  onVariantDiscountChange,
}) => {
  return (
    <>
      <Reorder.Group
        axis="y"
        values={products}
        onReorder={setProducts}
      >
        {products.map((product, index) => (
          <div key={product.id || index}>
            <Reorder.Item
              key={product.id}
              value={product}
            >
              <BundleProductRow
                index={index + 1}
                product={product}
                onEdit={() => onEdit(index)}
                onToggleVariants={() => onToggleVariants(index)}
                onAddDiscount={onAddDiscount}
                onDiscountChange={onDiscountChange}
              />

              {product.showVariants && (
                <VariantList
                  variants={product.variants}
                  selectedVariants={product.selectedVariants}
                  productIndex={index}
                  onRemoveVariant={onRemoveVariant}
                  productDiscountEnabled={product.discountEnabled}
                  onVariantDiscountChange={onVariantDiscountChange}
                />
              )}
            </Reorder.Item>
          </div>
        ))}
      </Reorder.Group>
      <button onClick={onAddProduct} className="add-product-btn">
        Add Product
      </button>
    </>
  );
};

export default BundleProductList;
