import classes from "./SortPanel.module.css";

type SortPanelProps = {
  sortValue: number;
  onSortChange: (value: number) => void;
};

const sortOptions = [
  { value: 1, label: "Recommended" },
  { value: 2, label: "Price: Low to High" },
  { value: 3, label: "Price: High to Low" },
  { value: 4, label: "Largest Discount" },
];

export const SortPanel = ({ sortValue, onSortChange }: SortPanelProps) => {
  return (
    <div className={classes.sortPanel}>
      <details open>
        <summary>
          <h2>Sort By</h2>
        </summary>
        <div className={classes.sortOptions}>
          {sortOptions.map((option) => (
            <label key={option.value} className={classes.sortOption}>
              <input
                type="radio"
                name="sort"
                value={option.value}
                checked={sortValue === option.value}
                onChange={(e) => onSortChange(Number(e.target.value))}
                className={classes.radioInput}
              />
              <span className={classes.radioLabel}>{option.label}</span>
            </label>
          ))}
        </div>
      </details>
    </div>
  );
};
