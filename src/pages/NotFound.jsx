import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-6 py-24 text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-(--primary)">404</p>
      <h1 className="mb-4 text-4xl font-bold text-(--text)">Page not found</h1>
      <p className="mb-8 text-lg text-(--text)/80">
        The page you’re looking for doesn’t exist or has moved.
      </p>
      <Link to="/" className="rounded-full bg-(--primary) px-5 py-2 text-sm font-semibold text-black transition hover:brightness-110">
        Return home
      </Link>
    </section>
  )
}

export default NotFound
