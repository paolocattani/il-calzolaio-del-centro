import { useEffect, useState } from 'react'

const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Il+Calzolaio+del+Centro+Padova%2C+Via+Boccalerie%2C+1%2C+35139+Padova+PD&query_place_id=ChIJo6mp8A7bfkcRfOgyTdzBFKg'
const PHONE_DISPLAY = '049 666034'
const PHONE_TEL = 'tel:+39049666034'


const NAV = [
  { href: '#servizi', label: 'Servizi' },
  { href: '#galleria', label: 'Galleria' },
  { href: '#prezzi', label: 'Prezzi' },
  { href: '#faq', label: 'FAQ' },
  { href: '#recensioni', label: 'Recensioni' },
  { href: '#contatti', label: 'Contatti' },
]

const SERVICES = [
  { name: "Riparazioni calzature", desc: "Suole, tacchi, cuciture e rifiniture per scarpe e stivali." },
  { name: "Cerniere e borse", desc: "Cerniere sostituite e borse riparate, in pelle e tessuto." },
  { name: "Chiavi duplicate", desc: "Duplicati di chiavi fatti in pochi minuti, mentre aspetti." },
  { name: "Cura della scarpa", desc: "Creme, spray e accessori per prendersi cura delle scarpe." }
]

// Listino di ESEMPIO: prezzi finti, da confermare col cliente
const PREZZI = [
  { name: "Cambio suole", price: "da 15" },
  { name: "Sostituzione tacchi", price: "da 8" },
  { name: "Cerniera borsa o giacca", price: "da 12" },
  { name: "Duplicato chiave", price: "3" }
]

// FAQ di ESEMPIO: risposte da confermare col cliente
const FAQS = [
  { q: "Quanto dura una riparazione?", a: "Dipende dal lavoro: le riparazioni semplici spesso in giornata, le altre in uno o due giorni. Chiamaci e ti diciamo subito." },
  { q: "Fate duplicati di chiavi?", a: "Sì, mentre aspetti: bastano pochi minuti." },
  { q: "Accettate carte?", a: "Sì, accettiamo contanti e carte." },
  { q: "Dove siete?", a: "In Via Boccalerie 1, in centro a Padova: a due passi dalle Piazze." }
]

// Galleria: foto di esempio, da sostituire con le foto vere
const GALLERY = [
  { src: "./gallery/gallery-1.jpg", alt: "Interno del negozio con le vetrine" },
  { src: "./gallery/gallery-2.jpg", alt: "Cliente ritira le scarpe al banco" },
  { src: "./gallery/gallery-3.jpg", alt: "Prodotti per la cura delle scarpe" }
]

function Badge() {
  return (
    <p className="rating">
      <strong>533</strong> recensioni su Google
    </p>
  )
}

function Nav() {
  return (
    <header className="nav">
      <a className="brand" href="#top">Il Calzolaio del Centro<span className="brand-sub"> Calzolaio · Padova</span></a>
      <nav className="nav-links">
        {NAV.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        <a className="btn btn-gold" href={PHONE_TEL}>Chiama</a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <img className="hero-img" src="./hero.jpg" alt="Banco del calzolaio con scarpe in pelle e attrezzi" />
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="eyebrow">Calzolaio · Chiavi · Padova centro</p>
        <h1>Le scarpe buone non si buttano: <em>si riparano</em>.</h1>
        <Badge />
        <div className="hero-cta">
          <a className="btn btn-gold" href={PHONE_TEL}>Chiama</a>

          <a className="btn btn-ghost" href={MAPS_URL} target="_blank" rel="noreferrer">Trovasi su Google Maps</a>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="section" id="servizi">
      <div className="section-head">
        <p className="eyebrow">Servizi</p>
        <h2>Cosa facciamo</h2>
      </div>
      <div className="grid">
        {SERVICES.map((s) => (
          <article className="card" key={s.name}>
            <h3>{s.name}</h3>
            <p>{s.desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Prices() {
  return (
    <section className="section" id="prezzi">
      <div className="section-head">
        <p className="eyebrow">Prezzi</p>
        <h2>Il listino</h2>
      </div>
      <div className="prezzi">
        {PREZZI.map((p) => (
          <div className="prezzo-row" key={p.name}>
            <span>{p.name}</span>
            <span className="prezzo-dots" aria-hidden="true" />
            <span className="prezzo-val">€ {p.price}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section className="section" id="faq">
      <div className="section-head">
        <p className="eyebrow">FAQ</p>
        <h2>Domande frequenti</h2>
      </div>
      <div className="faq">
        {FAQS.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function Gallery() {
  const [open, setOpen] = useState(-1)
  const [visibili, setVisibili] = useState(6)
  useEffect(() => {
    const onKey = (e) => {
      if (open < 0) return
      if (e.key === 'Escape') setOpen(-1)
      else if (e.key === 'ArrowRight') setOpen((open + 1) % GALLERY.length)
      else if (e.key === 'ArrowLeft') setOpen((open + GALLERY.length - 1) % GALLERY.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])
  return (
    <section className="section" id="galleria">
      <div className="section-head">
        <p className="eyebrow">Galleria</p>
        <h2>Il negozio</h2>
      </div>
      <div className="gallery-grid">
        {GALLERY.slice(0, visibili).map((g, i) => (
          <button key={g.src} className="gallery-item" onClick={() => setOpen(i)} aria-label={g.alt}>
            <img src={g.src} alt={g.alt} loading="lazy" />
          </button>
        ))}
      </div>
      {visibili < GALLERY.length && (
        <div className="gallery-more">
          <button className="btn btn-ghost" onClick={() => setVisibili(v => v + 6)}>Mostra altre foto</button>
        </div>
      )}
      {open >= 0 && (
        <div className="lightbox" onClick={() => setOpen(-1)}>
          <button className="lightbox-close" aria-label="Chiudi" onClick={() => setOpen(-1)}>×</button>
          <img src={GALLERY[open].src} alt={GALLERY[open].alt} onClick={(e) => e.stopPropagation()} />
          <p className="lightbox-caption" onClick={(e) => e.stopPropagation()}>{GALLERY[open].alt}</p>
          <div className="lightbox-nav" onClick={(e) => e.stopPropagation()}>
            <button aria-label="Precedente" onClick={() => setOpen((open + GALLERY.length - 1) % GALLERY.length)}>‹</button>
            <button aria-label="Successiva" onClick={() => setOpen((open + 1) % GALLERY.length)}>›</button>
          </div>
        </div>
      )}
    </section>
  )
}

// Recensioni vere dalla scheda Google (4,5 / 533). Testi reali, nomi di battesimo.
const REVIEWS = [
  { name: "Marina", stars: 5, text: "Il calzolaio lavora davvero molto bene! Sono rimasta molto soddisfatta del risultato, ha fatto un ottimo lavoro. Lo consiglio assolutamente!" },
  { name: "Yuri", stars: 5, text: "Lavoro preciso, tempi rispettati e prezzi onesti. Si vede l'esperienza e la cura per i dettagli." },
  { name: "Beatrice", stars: 5, text: "Esperienza top! Ho chiesto il duplicato di una chiave. Il signore è stato rapido e professionale. Consiglio!" }
]

function Reviews() {
  return (
    <section className="section reviews" id="recensioni">
      <img className="tools-img" src="./gallery/gallery-3.jpg" alt="Prodotti per la cura delle scarpe" />
      <div className="reviews-text">
        <p className="eyebrow">Recensioni</p>
        <h2>533 recensioni su Google.<br/>Chi ci ha provato torna.</h2>
        <p className="muted">Recensioni vere dei clienti, visibili sulla scheda Google del negozio.</p>
        <span className="review-google">4,5 su Google · 533 recensioni</span>
        <a className="btn btn-ghost" href={MAPS_URL} target="_blank" rel="noreferrer">Leggi le recensioni</a>
      </div>
      <div className="reviews-grid">
        {REVIEWS.map((r) => (
          <figure className="review-card" key={r.name}>
            <span className="review-stars" aria-label={r.stars + ' stelle su 5'}>{'★'.repeat(r.stars)}<span className="dim">{'★'.repeat(5 - r.stars)}</span></span>
            <blockquote>“{r.text}”</blockquote>
            <figcaption>{r.name} · recensione su Google</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="section" id="contatti">
      <div className="section-head">
        <p className="eyebrow">Contatti</p>
        <h2>Passa, chiamaci, ripara</h2>
      </div>
      <div className="grid contact-grid">
        <article className="card">
          <h3>Orari</h3>
          <p>Lun – Ven: 8.30 – 13.00 / 15.30 – 19.30<br/>Sab: 8.30 – 13.30 / 15.00 – 20.00<br/>Dom: chiuso</p>
        </article>
        <article className="card">
          <h3>Telefono</h3>
          <p><a href={PHONE_TEL}>{PHONE_DISPLAY}</a></p>

          <p><a href={MAPS_URL} target="_blank" rel="noreferrer">Apri su Google Maps</a></p>
        </article>
        <article className="card">
          <h3>Dove siamo</h3>
          <p>Via Boccalerie 1<br />35139 Padova (PD)</p>
        </article>
      </div>
      <div className="footer-cta">
        <p>Passa in negozio o chiamaci: le riparazioni semplici spesso si chiudono in giornata.</p>
        <a className="btn btn-gold" href={PHONE_TEL}>Chiama</a>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <Prices />
        <Faq />
        <Reviews />
        <Contact />
      </main>
      <footer className="footer">
        <p>Il Calzolaio del Centro · Via Boccalerie 1, 35139 Padova (PD) · <a href={PHONE_TEL}>{PHONE_DISPLAY}</a></p>
        <p>P.IVA e dati fiscali si aggiungono con il cliente · Sito demo</p>
      </footer>
    </>
  )
}
