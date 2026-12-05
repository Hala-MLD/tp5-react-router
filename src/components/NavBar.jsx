
import { Link } from 'react-router-dom'

function NavBar() {
  return (
    <nav>
      <Link to="/">Accueil</Link>
      {' | '}
      <Link to="/about">À Propos</Link>
      {' | '}
      <Link to="/articles">Articles</Link>
    </nav>
  )
}

export default NavBar
