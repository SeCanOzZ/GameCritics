import { useRouter } from 'next/router'
import articles from '../../data/articles.json'
import Link from 'next/link'

export default function Article() {
  const router = useRouter()
  const { slug } = router.query
  const article = articles.find(a => a.slug === slug)

  if(!article) {
    return <div style={{padding:40}}>Cargando...</div>
  }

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
        <article className="article-detail">
          <h1>{article.title}</h1>
          <p className="meta">{article.category} — {article.date}</p>
          <div className="content" dangerouslySetInnerHTML={{__html: article.content}}></div>
          <p><Link href="/">← Volver</Link></p>
        </article>
      </main>

      <footer className="site-footer">
        <div className="container">© {new Date().getFullYear()} Game Critics</div>
      </footer>
    </div>
  )
}
