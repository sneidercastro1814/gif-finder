import { useEffect, useState } from 'react'

// ¿El usuario abrió la app ya instalada (sin barra del navegador)?
const isRunningStandalone = (): boolean => window.matchMedia('(display-mode: standalone)').matches

// iPhone y iPad no avisan cuándo se puede instalar: hay que explicarle al usuario cómo hacerlo.
const isIOSDevice = (): boolean => /iphone|ipad|ipod/i.test(navigator.userAgent)

// Custom hook: escucha al navegador y nos dice si se puede mostrar el botón "Descargar app".
export const useInstallPrompt = () => {
    const [installEvent, setInstallEvent] = useState<BeforeInstallPromptEvent | null>(null)
    const [isInstalled, setIsInstalled] = useState(() => isRunningStandalone())

    useEffect(() => {
        // 1. El navegador avisa que la app se puede instalar.
        const handleBeforeInstallPrompt = (event: BeforeInstallPromptEvent) => {
            event.preventDefault() // evitamos el aviso automático: lo mostraremos con NUESTRO botón
            setInstallEvent(event) // guardamos el evento para usarlo después
        }

        // 2. El navegador avisa que la app quedó instalada.
        const handleAppInstalled = () => {
            setIsInstalled(true)
            setInstallEvent(null)
        }

        window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
        window.addEventListener('appinstalled', handleAppInstalled)

        // Limpieza: dejamos de escuchar cuando el componente desaparece.
        return () => {
            window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
            window.removeEventListener('appinstalled', handleAppInstalled)
        }
    }, [])

    // 3. Lo que pasa al tocar "Descargar app".
    const promptInstall = async () => {
        if (!installEvent) return

        await installEvent.prompt() // abre la ventana de instalación del navegador
        const { outcome } = await installEvent.userChoice // esperamos la respuesta del usuario

        if (outcome === 'accepted') {
            setIsInstalled(true)
        }

        setInstallEvent(null) // el evento solo se puede usar una vez
    }

    return {
        canInstall: installEvent !== null && !isInstalled,
        showIOSHint: isIOSDevice() && !isInstalled,
        promptInstall,
    }
}