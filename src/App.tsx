import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
import classes from './App.module.css'
import { FilterPanel } from './components/Filters'
import type { FilterState } from './types/filters'
import { useProductListing } from './utils/useProductListing'

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ProductListings />
    </QueryClientProvider>
  )
}

type Product = {
  id: string
  productName: string
  description: string 
  image: {
    url: string
  }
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
              <div key={product.id} className={classes.gridItem}>
                <p className={classes.productTitle}>{product.productName}</p>
                <img src={product.image.url} alt={product.productName} className={classes.productImage} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
