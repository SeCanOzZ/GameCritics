import Link from 'next/link'
import articles from '../data/articles.json'

export default function Home() {
  return (
    <div className="site">
      <header className="site-header">
        <div className="container">
          <div className="brand">
            <div className="logo-placeholder">LOGO</div>
            <h1 className="site-title">Game Critics</h1>
          </div>
          <nav className="main-nav">
            <Link href="/">Inicio</Link>
            <Link href="/categoria/Noticias">Noticias</Link>
            <Link href="/categoria/Análisis">Análisis</Link>
            <Link href="/categoria/Guías">Guías</Link>
            <Link href="/categoria/Opinión">Opinión</Link>
            <Link href="/categoria/Críticas">Críticas</Link>
          </nav>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <h2>Últimas noticias y análisis de videojuegos</h2>
          <p className="lead">Noticias, análisis y guías diarias. Diseño claro con detalles amarillo y blanco.</p>
        </section>

        <section className="articles">
          {articles.map(a => (
            <article key={a.slug} className="card">
              <h3><Link href={`/articulos/${a.slug}`}>{a.title}</Link></h3>
              <p className="meta">{a.category} — {a.date}</p>
              <p className="excerpt" dangerouslySetInnerHTML={{__html: a.excerpt}}></p>
              <Link href={`/articulos/${a.slug}`} className="read-more">Leer</Link>
            </article>
          ))}
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">© {new Date().getFullYear()} Game Critics — Hecho por SeCanOzZ</div>
      </footer>
    </div>
  )
}
