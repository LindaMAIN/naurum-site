import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { CartProvider } from '@/components/CartContext'

export const metadata = {
  title: 'Naurum — Soins capillaires naturels',
  description: 'Soins capillaires naturels et luxueux pour sublimer vos cheveux.',
}

export default function RootLayout({ children }) {
  return (
    <html lang='fr'>
      <body>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  )
}
