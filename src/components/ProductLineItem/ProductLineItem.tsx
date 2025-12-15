import type { Product } from "../../types/product";
import classes from "./PoroductLineItem.module.css";

export const ProductLineItem = ({ product }: { product: Product }) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: product.price.currencyCode,
    }).format(price);
  };

  return (
    <div className={classes.gridItem}>
      <img
        src={product.image.url}
        alt={product.productName}
        className={classes.productImage}
      />
      <p className={classes.productTitle}>{product.productName}</p>

      {product.averageRating && (
        <div className={classes.rating}>
          <span className={classes.stars}>
            {product.averageRating.toFixed(1)} ★
          </span>
          {product.reviewsCount > 0 && (
            <span className={classes.reviewCount}>
              ({product.reviewsCount})
            </span>
          )}
        </div>
      )}

      <div className={classes.priceContainer}>
        {product.price.isOnPromotion && product.price.wasPriceIncTax && (
          <span className={classes.wasPrice}>
            {formatPrice(product.price.wasPriceIncTax)}
          </span>
        )}
        <p className={classes.price}>
          {formatPrice(product.price.priceIncTax)}
        </p>
        {product.price.isOnPromotion && product.price.discountPercentage && (
          <span className={classes.discountPrice}>
            -{product.price.discountPercentage}%
          </span>
        )}
      </div>
    </div>
  );
};
