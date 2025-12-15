import type { Facet, FacetFilter } from "../../../types/filters";
import { CheckboxFilter } from "./CheckboxFilter";
import styles from "./FilterGroup.module.css";

type FilterGroupProps = {
  facet: Facet;
  selectedValue?: FacetFilter[];
  onChange: (value: FacetFilter[]) => void;
};

export const FilterGroup = ({
  facet,
  selectedValue,
  onChange,
}: FilterGroupProps) => {
  return (
    // Simple HTML based accordion for performance
    <details className={styles.filterGroup} open>
      <summary className={styles.filterTitle}>{facet.displayName}</summary>
      <CheckboxFilter
        options={facet.options}
        selectedValue={selectedValue}
        onChange={onChange}
        isExclusiveFilter={facet.facetType === 20}
      />
    </details>
  );
};
