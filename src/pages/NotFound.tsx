import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="cta not-found">
      <div className="cta-inner">
        <h2>Page not found</h2>
        <p>The page you're looking for doesn't exist.</p>
        <Link to="/" className="btn-story">
          Back to home
        </Link>
      </div>
    </section>
  )
}
