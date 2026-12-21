export type ProductCategorySlug =
  | 'headlights'
  | 'light-bars'
  | 'auxiliary-lights'
  | 'industrial-lights'
  | 'military'
  | 'accessories'

export interface ProductCategory {
  slug: ProductCategorySlug
  name: string
  shortLabel: string
  image: string
  description: string
  count: number
}

export interface ProductOption {
  label: string
  values: string[]
}

export interface Product {
  id: string
  slug: string
  partNumber: string
  name: string
  shortName: string
  category: ProductCategorySlug
  categoryLabel: string
  price: number
  image: string
  gallery: string[]
  badge?: string
  summary: string
  highlights: string[]
  specs: Record<string, string>
  options: ProductOption[]
  fitment: string[]
  inStock: boolean
  featured?: boolean
  rating: number
  reviewCount: number
}

export interface GalleryProject {
  id: string
  slug: string
  title: string
  vehicle: string
  category: string
  image: string
  summary: string
  lightsUsed: string[]
}

export interface DealerLocation {
  id: string
  name: string
  city: string
  state: string
  address: string
  phone: string
  type: 'Headquarters' | 'Authorized Dealer' | 'Installer'
}

export interface CartItem {
  product: Product
  quantity: number
  selectedOptions: Record<string, string>
}

export interface ConsultationBooking {
  id: string
  serviceType: string
  vehicleYear: string
  vehicleMake: string
  vehicleModel: string
  preferredDate: string
  preferredTime: string
  name: string
  email: string
  phone: string
  notes: string
}
