import type { Facet, FilterState } from "../../types/filters";
import { FilterGroup } from "./components/FilterGroup";
import styles from "./FilterPanel.module.css";

type FilterPanelProps = {
  facets: Facet[];
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
};

export const FilterPanel = ({
  facets,
  filters,
  onFilterChange,
}: FilterPanelProps) => {
  // Sort facets by priority here instead of query to keep source of truth centralized
  const sortedFacets = [...facets].sort((a, b) => a.priority - b.priority);

  const handleFilterUpdate = (
    facetIdentifier: string,
    value: FilterState[string]
  ) => {
    const updatedFilters = {
      ...filters,
      [facetIdentifier]: value,
    };

    // Remove empty filter arrays to keep state clean
    const cleanedFilters = Object.fromEntries(
      Object.entries(updatedFilters).filter(([, v]) => v.length)
    );

    onFilterChange(cleanedFilters);
  };

  return (
    <div className={styles.filterPanel}>
      <h2>Filters</h2>
      {sortedFacets.map((facet) => (
        <FilterGroup
          key={facet.identifier}
          facet={facet}
          selectedValue={filters[facet.identifier]}
          onChange={(value: FilterState[string]) =>
            handleFilterUpdate(facet.identifier, value)
          }
        />
      ))}
    </div>
  );
};
