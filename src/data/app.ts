/**
 * Destino del CTA. Se define con VITE_URL_APP (por ejemplo en .env.local)
 * cuando exista la app; mientras tanto lleva a la pregunta de prueba.
 */
const urlApp = import.meta.env.VITE_URL_APP as string | undefined
export const HAY_APP = Boolean(urlApp)
export const URL_APP = urlApp || '#prueba'
