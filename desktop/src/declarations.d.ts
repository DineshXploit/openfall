/// <reference types="@electron-forge/plugin-vite/forge-vite-env" />

interface Window {
  openfall: import('./shared/ipc').OpenFallApi;
}

declare module '*.css';
declare module '*.svg' {
  const url: string;
  export default url;
}
