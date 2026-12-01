import { toGifs } from '../adapters/gifAdapter'
import { env } from '../config/env'
import { GIFS_LIMIT } from '../constants/gifs'
import type { Gif } from '../types/gif'
import type { GiphyResponse } from '../types/giphy'

type GiphyEndpoint = 'trending' | 'search'

const buildUrl = (endpoint: GiphyEndpoint, params: Record<string, string> = {}): string => {
    const url = new URL(`${env.giphyBaseUrl}/${endpoint}`)

    url.searchParams.set('api_key', env.giphyApiKey)
    url.searchParams.set('limit', String(GIFS_LIMIT))
    url.searchParams.set('rating', 'g')

    Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value))

    return url.toString()
}

const getErrorMessage = (status: number): string => {
    if (status === 401 || status === 403) return 'La API key no es válida. Revisa tu archivo .env'
    if (status === 429) return 'Alcanzaste el límite de peticiones por hora. Intenta más tarde'
    return `Giphy respondió con un error (${status})`
}

const fetchGifs = async (
    endpoint: GiphyEndpoint,
    params: Record<string, string>,
    signal?: AbortSignal
): Promise<Gif[]> => {
    const response = await fetch(buildUrl(endpoint, params), { signal })

    if (!response.ok) {
        throw new Error(getErrorMessage(response.status))
    }

    const json: GiphyResponse = await response.json()
    return toGifs(json.data)
}

export const getTrendingGifs = (signal?: AbortSignal): Promise<Gif[]> =>
    fetchGifs('trending', {}, signal)

export const searchGifs = (query: string, signal?: AbortSignal): Promise<Gif[]> =>
    fetchGifs('search', { q: query, lang: 'es' }, signal)