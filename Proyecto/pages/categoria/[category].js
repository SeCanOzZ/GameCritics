import { useRouter } from 'next/router'
import articles from '../../data/articles.json'
import Link from 'next/link'

export default function CategoryPage(){
  const router = useRouter()
  const { category } = router.query
  const list = articles.filter(a => a.category === category)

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
          </nav>
        </div>
      </header>

      <main className="container">
        <h2>Sección: {category}</h2>
        <section className="articles">
          {list.map(a => (
            <article key={a.slug} className="card">
              <h3><Link href={`/articulos/${a.slug}`}>{a.title}</Link></h3>
              <p className="meta">{a.date}</p>
            </article>
          ))}
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">© {new Date().getFullYear()} Game Critics</div>
      </footer>
    </div>
  )
}
