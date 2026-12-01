import type { Gif } from '../types/gif'
import type { GiphyGif } from '../types/giphy'

export const toGif = (giphyGif: GiphyGif): Gif => {
    const { fixed_width, original } = giphyGif.images

    return {
        id: giphyGif.id,
        title: giphyGif.alt_text || giphyGif.title || 'GIF sin título',
        url: original.url,
        previewUrl: fixed_width.webp ?? fixed_width.url,
        width: Number(fixed_width.width),
        height: Number(fixed_width.height),
    }
}

export const toGifs = (giphyGifs: GiphyGif[]): Gif[] => giphyGifs.map(toGif)