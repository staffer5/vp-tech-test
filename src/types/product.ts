// abstracted version of the product type from the API
export type Product = {
  id: string;
  productName: string;
  description: string;
  image: {
    url: string;
  };
  price: {
    currencyCode: string;
    priceIncTax: number;
    wasPriceIncTax?: number;
    isOnPromotion: boolean;
    discountPercentage?: number;
  };
  averageRating?: number;
  reviewsCount: number;
};
