import Link from 'next/link'

export default function Home() {
  return (
    <div>
      <section style={{ background: '#6B3A1F', color: 'white', textAlign: 'center', padding: '120px 40px' }}>
        <p style={{ letterSpacing: 4, fontSize: 13, marginBottom: 16, opacity: 0.8 }}>DÉCOUVREZ LA NOUVEAUTÉ DE NAURUM</p>
        <h1 style={{ fontFamily: 'Georgia', fontSize: 56, marginBottom: 24, fontWeight: 'normal' }}>
          Sublimez vos cheveux
        </h1>
        <p style={{ maxWidth: 600, margin: '0 auto 40px', lineHeight: 1.8, opacity: 0.9 }}>
          Soins capillaires naturels enrichis en huiles essentielles précieuses.
        </p>
        <Link href='/produits' style={{ background: 'white', color: '#6B3A1F', padding: '12px 28px', letterSpacing: 2, fontSize: 14 }}>
          DÉCOUVRIR NOS PRODUITS
        </Link>
      </section>
    </div>
  )
}