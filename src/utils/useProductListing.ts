import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { FilterState } from "../types/filters";

/**
 * Simple clientside data fetching with React Query for simplicity here and caching.
 *
 * With more time I would liekly implement URL query params for shareable filter states, or use
 * SSR/hybrid approach for initial page load + client-side interactions.
 */

const PAGE_NUMBER = 1;
const API_URL = import.meta.env.VITE_API_URL;
const API_KEY = import.meta.env.VITE_API_KEY;

type ProductListingProps = {
  slug: string;
  pageSize: number;
  pageNumber?: number;
  additionalPages?: number;
  sort?: number;
  filters?: FilterState;
};

export const useProductListing = ({
  slug,
  pageSize,
  pageNumber,
  additionalPages,
  sort,
  filters,
}: ProductListingProps) => {
  const variables = {
    query: slug,
    pageSize: pageSize,
    pageNumber: pageNumber || PAGE_NUMBER,
    additionalPages: additionalPages || 0,
    sort: sort || 1,
    facets: filters || {},
  };

  const { isPending, error, data, isFetching } = useQuery({
    queryKey: ["productListing", variables],
    queryFn: async () => {
      const res = await fetch(
        `${API_URL}/interviews/listings?apiKey=${API_KEY}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...variables,
          }),
        }
      );
      return await res.json();
    },
    // Keep previous data while fetching new data to maintain filters list
    placeholderData: keepPreviousData,
  });

  return {
    isPending,
    error,
    data,
    isFetching,
  };
};
