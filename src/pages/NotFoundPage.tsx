import { Link } from 'react-router'

export const NotFoundPage = () => {
    return (
        <main className="not-found">
            <span className="not-found__code">404</span>
            <h1 className="not-found__title">Esta página no existe</h1>
            <Link className="button button--primary" to="/">
                Volver al inicio
            </Link>
        </main>
    )
}