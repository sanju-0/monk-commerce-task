import DiscountInput from "./DiscountInput";
import IconButton from "@mui/material/IconButton";
import DragIndicatorTwoTone from "@mui/icons-material/DragIndicatorTwoTone";
import { Reorder, useDragControls } from "framer-motion";

const VariantList = ({
  variants,
  selectedVariants,
  productIndex,
  onRemoveVariant,
  productDiscountEnabled,
  onVariantDiscountChange,
}) => {
  const controls = useDragControls();
  return (
    <Reorder.Group axis="y" values={variants} onReorder={selectedVariants}>
      <div className="variant-list">
        {variants
          .filter((v) => selectedVariants.includes(v.id))
          .map((variant) => (
            <div key={variant.id} className="variant-row-ui">
              <IconButton
                aria-label="edit"
                onPointerDown={(e) => controls.start(e)}
              >
                <DragIndicatorTwoTone />
              </IconButton>
              <span>{variant.name}</span>

              {productDiscountEnabled && (
                <DiscountInput
                  discount={variant.discount}
                  onChange={(d) =>
                    onVariantDiscountChange(productIndex, variant.id, d)
                  }
                />
              )}

              <span
                className="remove-variant"
                onClick={() => onRemoveVariant(productIndex, variant.id)}
              >
                ✕
              </span>
            </div>
          ))}
      </div>
    </Reorder.Group>
  );
};

export default VariantList;
