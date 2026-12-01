import { useEffect, useRef, useState } from 'react'
import { AppHeader } from '../components/layout/AppHeader'
import { GifGrid } from '../components/gifs/GifGrid'
import { Loader } from '../components/feedback/Loader'
import { PoweredByGiphy } from '../components/layout/PoweredByGiphy'
import { QuickFilters } from '../components/gifs/QuickFilters'
import { SearchBar } from '../components/gifs/SearchBar'
import { StatusMessage } from '../components/feedback/StatusMessage'
import { Toast } from '../components/feedback/Toast'
import { DEBOUNCE_DELAY_MS, QUICK_FILTERS, TOAST_DURATION_MS } from '../constants/gifs'
import { useAuth } from '../hooks/useAuth'
import { useDebounce } from '../hooks/useDebounce'
import { useGifs } from '../hooks/useGifs'
import { useInstallPrompt } from '../hooks/useInstallPrompt'
import type { Gif } from '../types/gif'

export const GifsPage = () => {
    const { user, logout } = useAuth()
    const { canInstall, promptInstall } = useInstallPrompt()

    const [query, setQuery] = useState('')
    const [toastMessage, setToastMessage] = useState<string | null>(null)
    const searchInputRef = useRef<HTMLInputElement>(null)

    const debouncedQuery = useDebounce(query, DEBOUNCE_DELAY_MS)
    const { gifs, isLoading, error, retry } = useGifs(debouncedQuery)

    useEffect(() => {
        searchInputRef.current?.focus()
    }, [])

    useEffect(() => {
        if (!toastMessage) return

        const timeoutId = setTimeout(() => setToastMessage(null), TOAST_DURATION_MS)
        return () => clearTimeout(timeoutId)
    }, [toastMessage])

    const handleClear = () => {
        setQuery('')
        searchInputRef.current?.focus()
    }

    const handleSelectGif = async (gif: Gif) => {
        try {
            await navigator.clipboard.writeText(gif.url)
            setToastMessage('¡Enlace del GIF copiado! 📋')
        } catch {
            setToastMessage('No se pudo copiar el enlace')
        }
    }

    const term = debouncedQuery.trim()
    const sectionTitle = term ? `Resultados para “${term}”` : 'Tendencias'

    const renderContent = () => {
        if (isLoading) return <Loader />

        if (error) {
            return (
                <StatusMessage
                    variant="error"
                    title="No pudimos cargar los GIFs"
                    description={error}
                    actionLabel="Reintentar"
                    onAction={retry}
                />
            )
        }

        if (gifs.length === 0) {
            const emptyMessage = term
                ? `No encontramos GIFs para “${term}”. Prueba con otra palabra.`
                : 'GIPHY no devolvió tendencias en este momento.'

            return <StatusMessage variant="empty" title="Sin resultados" description={emptyMessage} />
        }

        return <GifGrid gifs={gifs} onSelect={handleSelectGif} />
    }

    return (
        <div className="gifs-page">
            <AppHeader
                userName={user?.name ?? 'Invitado'}
                onLogout={logout}
                onInstall={canInstall ? promptInstall : undefined}
            />

            <div className="gifs-page__toolbar">
                <SearchBar ref={searchInputRef} value={query} onChange={setQuery} onClear={handleClear} />
                <QuickFilters filters={QUICK_FILTERS} activeValue={query} onSelect={setQuery} />
            </div>

            <main className="gifs-page__content">
                <h1 className="section-title">{sectionTitle}</h1>
                {renderContent()}
            </main>

            <PoweredByGiphy />
            <Toast message={toastMessage} />
        </div>
    )
}