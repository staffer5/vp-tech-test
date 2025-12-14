export interface RangeValue {
  gte?: number;
  lte?: number;
}

export interface FacetOption {
  identifier: string;
  value: string | RangeValue;
  displayValue: string;
  productCount: number;
  priority: number;
}

export interface Facet {
  identifier: string;
  displayName: string;
  priority: number;
  options: FacetOption[];
  facetType: 10 | 20;
}

export interface FacetFilter {
  identifier: string;
  value: string | RangeValue;
}

export type FilterState = {
  [facetIdentifier: string]: FacetFilter[];
};
