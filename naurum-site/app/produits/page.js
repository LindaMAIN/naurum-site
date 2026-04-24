'use client'
import { useCart } from '@/components/CartContext'

const PRODUITS = [
  { id: 1, name: 'Chantilly de Karité 150ml', price: 8.99, desc: 'Nourrit en profondeur, hydrate intensément et redonne de la brillance dès la première utilisation.' },
  { id: 2, name: 'Chantilly de Karité 300ml', price: 14.99, desc: 'La grande taille — idéale pour un usage quotidien.' },
  { id: 3, name: 'Sérum Nectar', price: 10.99, desc: 'Enrichi en huiles de macadamia, avocat, amla, jojoba, moutarde, coco et olive.' },
  { id: 4, name: 'Gel de Lin', price: 7.99, desc: 'Soin naturel et démêlant qui hydrate, facilite le coiffage et protège les cheveux.' },
  { id: 5, name: 'BOX Complète', price: 24.99, desc: 'Chantilly Karité 150ml + Sérum Nectar + Gel de Lin.' },
]

export default function Produits() {
  const { addToCart } = useCart()

  return (
    <div style={{ maxWidth: 1100, margin: '60px auto', padding: '0 40px' }}>
      <h1 style={{ textAlign: 'center', fontFamily: 'Georgia', fontSize: 40, color: '#6B3A1F', marginBottom: 60 }}>
        Nos Produits
      </h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 32 }}>
        {PRODUITS.map(prod => (
          <div key={prod.id} style={{ background: '#F5E6DA', borderRadius: 8, padding: 32 }}>
            <div style={{ height: 220, background: '#E8C9A0', borderRadius: 6, marginBottom: 20 }} />
            <h2 style={{ fontFamily: 'Georgia', fontSize: 20, marginBottom: 10, color: '#4A2000' }}>{prod.name}</h2>
            <p style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 16, color: '#555' }}>{prod.desc}</p>
            <p style={{ fontSize: 22, fontWeight: 'bold', color: '#6B3A1F', marginBottom: 20 }}>{prod.price.toFixed(2)}€</p>
            <button
              onClick={() => addToCart(prod)}
              className='btn-primary'
              style={{ width: '100%', cursor: 'pointer', border: 'none' }}
            >
              AJOUTER AU PANIER
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
