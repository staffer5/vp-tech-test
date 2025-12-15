import type { Product } from '../../types/product'
import classes from './PoroductLineItem.module.css'

export const ProductLineItem = ({ product }: { product: Product }) => {
  return (
    <div className={classes.gridItem}>
      <img src={product.image.url} alt={product.productName} className={classes.productImage} />
      <p className={classes.productTitle}>{product.productName}</p>
      <p className={classes.price}>
        {new Intl.NumberFormat('en-GB', {
          style: 'currency',
          currency: product.price.currencyCode
        }).format(product.price.priceIncTax)}
      </p>
    </div>
  )
}