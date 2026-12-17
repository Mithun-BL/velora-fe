export interface Product {
  id: string
  name: string
  tagline?: string
  description?: string
  details?: string[]
  price: number
  originalPrice?: number
  category: 'Women' | 'Men' | 'Accessories' | 'Footwear'
  imageUrl: string
  images?: string[]
  rating: number
  reviewsCount: number
  sizes?: string[]
  colors?: { name: string; hex: string }[]
  isNewArrival?: boolean
  isBestSeller?: boolean
}

export interface CartItem {
  product: Product
  size: string
  color?: string
  quantity: number
}
