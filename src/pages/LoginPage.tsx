import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { LoginForm } from '../components/auth/LoginForm'
import { useAuth } from '../hooks/useAuth'
import type { Credentials } from '../types/auth'

const INITIAL_FORM: Credentials = { email: '', password: '' }

export const LoginPage = () => {
    const { login, isAuthenticated } = useAuth()
    const navigate = useNavigate()

    const [form, setForm] = useState<Credentials>(INITIAL_FORM)
    const [error, setError] = useState<string | null>(null)
    const [isSubmitting, setIsSubmitting] = useState(false)

    if (isAuthenticated) {
        return <Navigate to="/gifs" replace />
    }

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target
        setForm((previous) => ({ ...previous, [name]: value }))
    }

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        setError(null)
        setIsSubmitting(true)

        try {
            await login(form)
            navigate('/gifs', { replace: true })
        } catch (err) {
            setError(err instanceof Error ? err.message : 'No fue posible ingresar')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <main className="login-page">
            <section className="login-card">
                <span className="logo logo--large" aria-hidden="true">
                    GIF
                </span>
                <h1 className="login-card__title">GifFinder</h1>
                <p className="login-card__subtitle">Encuentra el GIF perfecto para cada conversación</p>

                <LoginForm
                    values={form}
                    error={error}
                    isSubmitting={isSubmitting}
                    onChange={handleChange}
                    onSubmit={handleSubmit}
                />
            </section>
        </main>
    )
}