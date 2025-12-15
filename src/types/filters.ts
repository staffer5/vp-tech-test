export type RangeValue = {
  gte?: number;
  lte?: number;
}

export type FacetOption = {
  identifier: string;
  value: string | RangeValue;
  displayValue: string;
  productCount: number;
  priority: number;
}

export type Facet = {
  identifier: string;
  displayName: string;
  priority: number;
  options: FacetOption[];
  facetType: 10 | 20;
}

export type FacetFilter = {
  identifier: string;
  value: string | RangeValue;
}

export type FilterState = {
  [facetIdentifier: string]: FacetFilter[];
};
