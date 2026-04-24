'use client'
import Link from 'next/link'
import { useCart } from './CartContext'

export default function Header() {
  const { cart } = useCart()
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0)

  return (
    <header style={{ background: '#6B3A1F', padding: '16px 40px' }}>
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href='/' style={{ color: 'white', fontSize: 28, fontFamily: 'Georgia', letterSpacing: 4 }}>
          NAURUM
        </Link>
        <div style={{ display: 'flex', gap: 32 }}>
          <Link href='/' style={{ color: 'white', fontSize: 13, letterSpacing: 2 }}>ACCUEIL</Link>
          <Link href='/produits' style={{ color: 'white', fontSize: 13, letterSpacing: 2 }}>PRODUITS</Link>
          <Link href='/contact' style={{ color: 'white', fontSize: 13, letterSpacing: 2 }}>CONTACT</Link>
          <Link href='/panier' style={{ color: 'white', fontSize: 13, letterSpacing: 2 }}>
            PANIER {totalItems > 0 && `(${totalItems})`}
          </Link>
        </div>
      </nav>
    </header>
  )
}
