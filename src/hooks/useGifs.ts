import { useEffect, useState } from 'react'
import { getTrendingGifs, searchGifs } from '../services/giphyService'
import type { Gif } from '../types/gif'

export const useGifs = (query: string) => {
    const [gifs, setGifs] = useState<Gif[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [attempt, setAttempt] = useState(0)

    useEffect(() => {
        const controller = new AbortController()

        const loadGifs = async () => {
            setIsLoading(true)
            setError(null)

            try {
                const term = query.trim()
                const result = term
                    ? await searchGifs(term, controller.signal)
                    : await getTrendingGifs(controller.signal)
                setGifs(result)
            } catch (err) {
                if (controller.signal.aborted) return
                setError(err instanceof Error ? err.message : 'Ocurrió un error inesperado')
            } finally {
                if (!controller.signal.aborted) setIsLoading(false)
            }
        }

        loadGifs()

        return () => controller.abort()
    }, [query, attempt])

    const retry = () => setAttempt((current) => current + 1)

    return { gifs, isLoading, error, retry }
}