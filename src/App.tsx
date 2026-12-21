import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { CartProvider } from '@/context/CartContext'
import { OperationsProvider } from '@/context/OperationsContext'
import { Layout } from '@/components/layout/Layout'
import { HomePage } from '@/pages/HomePage'
import { ShopPage } from '@/pages/ShopPage'
import { ProductDetailPage } from '@/pages/ProductDetailPage'
import { GalleryPage } from '@/pages/GalleryPage'
import { AboutPage } from '@/pages/AboutPage'
import { ConsultationPage } from '@/pages/ConsultationPage'
import { ContactPage } from '@/pages/ContactPage'
import { ProfilePage } from '@/pages/ProfilePage'
import { OperationsPage } from '@/pages/OperationsPage'

export function App() {
  return (
    <CartProvider>
      <OperationsProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/product/:slug" element={<ProductDetailPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/consultation" element={<ConsultationPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/operations" element={<OperationsPage />} />
              <Route path="*" element={<HomePage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </OperationsProvider>
    </CartProvider>
  )
}

export default App
