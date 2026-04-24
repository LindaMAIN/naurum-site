'use client'
import { useCart } from '@/components/CartContext'
import Link from 'next/link'

export default function Panier() {
  const { cart, removeFromCart, updateQty, total } = useCart()

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '120px 40px' }}>
        <p style={{ fontFamily: 'Georgia', fontSize: 28, color: '#6B3A1F', marginBottom: 24 }}>
          Votre panier est vide
        </p>
        <Link href='/produits' className='btn-primary'>VOIR LES PRODUITS</Link>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: 800, margin: '60px auto', padding: '0 40px' }}>
      <h1 style={{ fontFamily: 'Georgia', fontSize: 40, color: '#6B3A1F', marginBottom: 40 }}>Mon Panier</h1>

      {cart.map(item => (
        <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          borderBottom: '1px solid #E8C9A0', paddingBottom: 20, marginBottom: 20 }}>
          <div>
            <p style={{ fontFamily: 'Georgia', fontSize: 18 }}>{item.name}</p>
            <p style={{ color: '#6B3A1F', fontWeight: 'bold' }}>{item.price.toFixed(2)}€</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <button onClick={() => updateQty(item.id, item.qty - 1)}
              style={{ background: '#6B3A1F', color: 'white', border: 'none', width: 32, height: 32, borderRadius: 4, cursor: 'pointer', fontSize: 18 }}>−</button>
            <span style={{ minWidth: 24, textAlign: 'center' }}>{item.qty}</span>
            <button onClick={() => updateQty(item.id, item.qty + 1)}
              style={{ background: '#6B3A1F', color: 'white', border: 'none', width: 32, height: 32, borderRadius: 4, cursor: 'pointer', fontSize: 18 }}>+</button>
            <button onClick={() => removeFromCart(item.id)}
              style={{ background: 'none', border: 'none', color: '#999', cursor: 'pointer', fontSize: 20 }}>✕</button>
          </div>
        </div>
      ))}

      <div style={{ textAlign: 'right', marginTop: 32 }}>
        <p style={{ fontSize: 24, fontWeight: 'bold', color: '#4A2000', marginBottom: 24 }}>
          Total : {total.toFixed(2)}€
        </p>
        <Link href='/paiement' className='btn-primary'>PASSER LA COMMANDE</Link>
      </div>
    </div>
  )
}
 
