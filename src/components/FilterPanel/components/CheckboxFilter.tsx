import type {
  FacetFilter,
  FacetOption,
  RangeValue,
} from "../../../types/filters";
import styles from "./CheckboxFilter.module.css";

type CheckboxFilterProps = {
  options: FacetOption[];
  selectedValue?: FacetFilter[];
  onChange: (value: FacetFilter[]) => void;
  isExclusiveFilter?: boolean;
};

export const CheckboxFilter = ({
  options,
  selectedValue = [],
  onChange,
  isExclusiveFilter = false,
}: CheckboxFilterProps) => {
  const sortedOptions = [...options].sort((a, b) => a.priority - b.priority);

  const handleChange = (option: FacetOption, checked: boolean) => {
    if (checked) {
      if (isExclusiveFilter) {
        // For exclusive filters replace the array with this one filter, there cant be multiple
        onChange([{ identifier: option.identifier, value: option.value }]);
      } else {
        // For non-exclusive add to existing selections
        onChange([
          ...selectedValue,
          { identifier: option.identifier, value: option.value },
        ]);
      }
    } else {
      if (isExclusiveFilter) {
        // Clear the selection entirely as there is only one filter here
        onChange([]);
      } else {
        // Remove just this selected value for non-exclusive filters
        onChange(
          selectedValue.filter((f) => f.identifier !== option.identifier)
        );
      }
    }
  };

  const isChecked = (option: FacetOption): boolean => {
    // For non-exlusive filters check if this option's identifier is in the selected array
    if (!isExclusiveFilter) {
      return selectedValue.some((f) => f.identifier === option.identifier);
    }

    // For exclusive filters check if this range matches the selected range
    if (!selectedValue.length) return false;
    const selectedRange = selectedValue[0].value as RangeValue;
    const optionRange = option.value as RangeValue;
    return (
      selectedRange.gte === optionRange.gte &&
      selectedRange.lte === optionRange.lte
    );
  };

  return (
    <div className={styles.checkboxList}>
      {sortedOptions.map((option) => {
        const checked = isChecked(option);
        const isDisabled = option.productCount === 0;

        return (
          <label
            key={option.identifier}
            className={`${styles.checkboxItem} ${
              isDisabled ? styles.disabled : ""
            }`}
          >
            <input
              type="checkbox"
              checked={checked}
              disabled={isDisabled}
              onChange={(e) => handleChange(option, e.target.checked)}
              className={styles.checkbox}
            />
            <span className={styles.label}>
              {option.displayValue}
              <span className={styles.count}>({option.productCount})</span>
            </span>
          </label>
        );
      })}
    </div>
  );
};
