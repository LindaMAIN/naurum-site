'use client'
import { useCart } from '@/components/CartContext'
import { loadStripe } from '@stripe/stripe-js'
import Script from 'next/script'

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)

export default function Paiement() {
  const { cart, total } = useCart()

  async function handleStripePayment() {
    // Avec Payment Links Stripe — remplace l'URL par ton lien Stripe
    // Crée un lien dans Stripe Dashboard → Payment Links → Create
    window.location.href = 'https://buy.stripe.com/TON_LIEN_ICI'
  }

  return (
    <div style={{ maxWidth: 600, margin: '60px auto', padding: '0 40px' }}>
      <h1 style={{ fontFamily: 'Georgia', fontSize: 40, color: '#6B3A1F', marginBottom: 40 }}>Paiement</h1>

      {/* Récap commande */}
      <div style={{ background: '#F5E6DA', borderRadius: 8, padding: 24, marginBottom: 32 }}>
        <h2 style={{ fontFamily: 'Georgia', fontSize: 20, marginBottom: 16 }}>Récapitulatif</h2>
        {cart.map(item => (
          <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span>{item.name} × {item.qty}</span>
            <span style={{ fontWeight: 'bold' }}>{(item.price * item.qty).toFixed(2)}€</span>
          </div>
        ))}
        <div style={{ borderTop: '1px solid #C8936A', marginTop: 16, paddingTop: 16,
          display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: 20 }}>
          <span>Total</span>
          <span style={{ color: '#6B3A1F' }}>{total.toFixed(2)}€</span>
        </div>
      </div>

      {/* Bouton Stripe */}
      <button onClick={handleStripePayment} className='btn-primary'
        style={{ width: '100%', border: 'none', cursor: 'pointer', marginBottom: 16, fontSize: 16 }}>
        PAYER PAR CARTE (Stripe)
      </button>

      {/* Bouton PayPal */}
      <Script src='https://www.paypal.com/sdk/js?client-id=YOUR_PAYPAL_CLIENT_ID&currency=EUR' />
      <div id='paypal-button-container' style={{ marginTop: 16 }} />
      <Script>{`
        if (window.paypal) {
          paypal.Buttons({
            createOrder: (data, actions) => actions.order.create({
              purchase_units: [{ amount: { value: '${total.toFixed(2)}' } }]
            }),
            onApprove: (data, actions) => actions.order.capture().then(() => {
              alert('Paiement réussi ! Merci pour votre commande.')  
            })
          }).render('#paypal-button-container')
        }
      `}</Script>
    </div>
  )
}
