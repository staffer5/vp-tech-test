export type Product = {
  id: string
  productName: string
  description: string 
  image: {
    url: string
  }
  price: {
    currencyCode: string
    priceIncTax: number
  }
}