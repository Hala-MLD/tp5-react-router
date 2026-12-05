
import {
  Routes,
  Route,
  useNavigate,
  Link,
  useParams
} from 'react-router-dom'

import { useState, useEffect } from 'react'
import NavBar from './components/NavBar'

function Home() {
  return <h1>Bienvenue sur le Blog</h1>
}

function About() {
  const navigate = useNavigate()

  function handleBack() {
    navigate('/')
  }

  return (
    <div>
      <h1>À Propos</h1>
      <button onClick={handleBack}>
        Retour à l'accueil
      </button>
    </div>
  )
}

function Articles() {
  return (
    <div>
      <h1>Liste des Articles</h1>

      <Link to="/articles/1">Article 1</Link>
      <br />
      <Link to="/articles/2">Article 2</Link>
    </div>
  )
}

function ArticleDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [articleTitle, setArticleTitle] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => {
      if (id === '1') {
        setArticleTitle('Titre du premier article')
      } else if (id === '2') {
        setArticleTitle('Titre du deuxième article')
      }
    }, 500)

    return () => clearTimeout(timer)
  }, [id])

  function handleDeleteAndRedirect() {
    console.log("Article supprimé !")
    navigate('/articles')
  }

  return (
    <div>
      <h2>Détail de l'article #{id}</h2>

      {articleTitle === ''
        ? <p>Chargement...</p>
        : <h3>{articleTitle}</h3>
      }

      <button onClick={handleDeleteAndRedirect}>
        Supprimer l'Article
      </button>
    </div>
  )
}

function NotFound() {
  return <h1>Erreur 404 : Page Non Trouvée</h1>
}

function App() {
  return (
    <div>
      <NavBar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/articles" element={<Articles />} />
        <Route path="/articles/:id" element={<ArticleDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}

export default App
