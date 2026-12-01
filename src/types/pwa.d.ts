interface BeforeInstallPromptEvent extends Event {
    readonly platforms: string[]
    readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>
    prompt: () => Promise<void>
}

// Le enseñamos a `window` que puede emitir este evento.
interface WindowEventMap {
    beforeinstallprompt: BeforeInstallPromptEvent
}