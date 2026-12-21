export const REPO = 'https://github.com/Abhishek764/openfall'
export const RELEASE = `${REPO}/releases/latest`
export const INSTALLER = `${RELEASE}/download/OpenFallSetup.exe` // the newest release's installer
export const BASE = import.meta.env.BASE_URL

export const asset = (path: string) => `${BASE}${path}`
