/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** 後端網址，例如 https://api.example.com；留空時走同網域的 /api（開發時由 Vite proxy 轉發） */
  readonly VITE_API_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
