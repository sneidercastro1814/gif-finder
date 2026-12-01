import { BrowserRouter, Route, Routes } from 'react-router'
import { AuthProvider } from './context/AuthProvider'
import { GifsPage } from './pages/GifsPage'
import { LoginPage } from './pages/LoginPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ProtectedRoute } from './routes/ProtectedRoute'

export const App = () => {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>
                    <Route path="/" element={<LoginPage />} />

                    {/* Rutas privadas: solo se ven con sesión iniciada */}
                    <Route element={<ProtectedRoute />}>
                        <Route path="/gifs" element={<GifsPage />} />
                    </Route>

                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    )
}