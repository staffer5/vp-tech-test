import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import classes from "./App.module.css";
import { FilterPanel } from "./components/FilterPanel";
import { Pagination } from "./components/Pagination/Pagination";
import { ProductLineItem } from "./components/ProductLineItem/ProductLineItem";
import { SortPanel } from "./components/SortPanel/SortPanel";
import type { FilterState } from "./types/filters";
import type { Product } from "./types/product";
import { useProductListing } from "./utils/useProductListing";

const queryClient = new QueryClient();
const PAGE_SIZE = 3;

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ProductListings />
    </QueryClientProvider>
  );
}

function ProductListings() {
  const [filters, setFilters] = useState<FilterState>({});
  const [pageNumber, setPageNumber] = useState(1);
  const [sort, setSort] = useState(1);

  const { data, isFetching } = useProductListing({
    slug: "toilets",
    pageSize: PAGE_SIZE,
    pageNumber: pageNumber,
    filters: filters,
    sort: sort,
  });

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
    setPageNumber(1); // Reset to page 1 when filters change
  };

  const totalPages = data?.pagination
    ? Math.ceil(data.pagination.total / PAGE_SIZE)
    : 0;

  return (
    <div className={classes.container}>
      <h1>Product Listings</h1>
      <div className={classes.grid}>
        <div className={classes.filterColumn}>
          <SortPanel sortValue={sort} onSortChange={setSort} />
          {data?.facets && (
            <FilterPanel
              facets={data.facets}
              filters={filters}
              onFilterChange={handleFilterChange}
            />
          )}
        </div>
        <div className={classes.productList}>
          <div
            className={`${classes.productGrid} ${
              isFetching ? classes.loading : ""
            }`}
          >
            {data?.products.map((product: Product) => (
              <ProductLineItem key={product.id} product={product} />
            ))}
          </div>
          <Pagination
            currentPage={pageNumber}
            totalPages={totalPages}
            onPageChange={setPageNumber}
            isLoading={isFetching}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
