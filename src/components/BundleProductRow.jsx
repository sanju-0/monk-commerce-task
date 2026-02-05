import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import DragIndicatorTwoTone from "@mui/icons-material/DragIndicatorTwoTone";
import DiscountInput from "./DiscountInput";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Reorder } from "framer-motion";

const BundleProductRow = ({
  index,
  product,
  onEdit,
  onToggleVariants,
  onAddDiscount,
  onDiscountChange,
}) => {
  const hasMultipleVariants = product.variants?.length > 0;
  return (
    <>
      <Reorder.Item value={product} dragListener={false}>
        <div className="product-row">
          <IconButton aria-label="edit">
            <DragIndicatorTwoTone />
          </IconButton>
          <span>{index}.</span>

          <div className="input-wrapper">
            <input
              type="text"
              value={product.name}
              placeholder="Select Product"
              disabled
            />
            <IconButton aria-label="edit" onClick={() => onEdit(product)}>
              <EditIcon />
            </IconButton>
          </div>

          {!product.discountEnabled ? (
            <button className="addBtn" onClick={() => onAddDiscount(index - 1)}>
              Add Discount
            </button>
          ) : (
            <DiscountInput
              discount={product.discount}
              onChange={(d) => onDiscountChange(index - 1, d)}
            />
          )}
        </div>
      </Reorder.Item>
      {hasMultipleVariants && (
        <div className="variant-toggle">
          {product.showVariants ? (
            <button onClick={onToggleVariants}>
              Hide Variants
              <IconButton onClick={onToggleVariants}>
                <ExpandLessIcon />
              </IconButton>
            </button>
          ) : (
            <button onClick={onToggleVariants}>
              Show Variants
              <IconButton onClick={onToggleVariants}>
                <ExpandMoreIcon />
              </IconButton>
            </button>
          )}
        </div>
      )}
    </>
  );
};

export default BundleProductRow;
