import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { InstallButton } from '../components/pwa/InstallButton'
import { IOSInstallHint } from '../components/pwa/IOSInstallHint'
import { LoginForm } from '../components/auth/LoginForm'
import { useAuth } from '../hooks/useAuth'
import { useInstallPrompt } from '../hooks/useInstallPrompt'
import type { Credentials } from '../types/auth'

const INITIAL_FORM: Credentials = { email: '', password: '' }

// Componente CONTENEDOR: maneja estado y lógica, y se los pasa a LoginForm.
export const LoginPage = () => {
    const { login, isAuthenticated } = useAuth()
    const navigate = useNavigate()
    const { canInstall, showIOSHint, promptInstall } = useInstallPrompt()

    const [form, setForm] = useState<Credentials>(INITIAL_FORM)
    const [error, setError] = useState<string | null>(null)
    const [isSubmitting, setIsSubmitting] = useState(false)

    // Si ya hay sesión, no tiene sentido mostrar el login.
    if (isAuthenticated) {
        return <Navigate to="/gifs" replace />
    }

    // Un solo manejador para todos los inputs gracias al atributo `name`.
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

                {(canInstall || showIOSHint) && (
                    <div className="login-card__install">
                        {canInstall && <InstallButton onInstall={promptInstall} />}
                        {showIOSHint && <IOSInstallHint />}
                    </div>
                )}
            </section>
        </main>
    )
}