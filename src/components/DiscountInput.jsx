const DiscountInput = ({ discount = {}, onChange }) => {
  const value = discount.value ?? 0;
  const type = discount.type ?? "FLAT";

  return (
    <div className="discount-box">
      <input
        type="number"
        min="0"
        value={value}
        onChange={(e) =>
          onChange({
            value: Number(e.target.value),
            type,
          })
        }
      />

      <select
        value={type}
        onChange={(e) =>
          onChange({
            value,
            type: e.target.value,
          })
        }
      >
        <option value="FLAT">₹ Off</option>
        <option value="PERCENT">% Off</option>
      </select>
    </div>
  );
};

export default DiscountInput;
