import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
import classes from './App.module.css'
import { FilterPanel } from './components/Filters'
import { ProductLineItem } from './components/ProductLineItem/ProductLineItem'
import type { FilterState } from './types/filters'
import type { Product } from './types/product'
import { useProductListing } from './utils/useProductListing'

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ProductListings />
    </QueryClientProvider>
  )
}


function ProductListings() {
  const [filters, setFilters] = useState<FilterState>({})
  
  const { data, isFetching } = useProductListing({ 
    slug: 'toilets', 
    pageSize: 1,
    filters: filters
  })

  return (
    <div className={classes.container}>
      <h1>Product Listings</h1>
      <div className={classes.grid}>
        <div className={classes.filterColumn}>
          {data?.facets && (
            <FilterPanel
              facets={data.facets}
              filters={filters}
              onFilterChange={setFilters}
            />
          )}
        </div>
        <div className={classes.productList}>
          <div className={`${classes.productGrid} ${isFetching ? classes.loading : ''}`}>
            {data?.products.map((product: Product) => (
              <ProductLineItem key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
