import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import { WasfatiProvider } from './context/WasfatiProvider.tsx'
import { LanguageProvider } from './i18n/LanguageProvider.tsx'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <WasfatiProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </WasfatiProvider>
    </LanguageProvider>
  </StrictMode>,
)
