import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Gurmukhi font for the paath text. Browsers fetch it only when Gurmukhi is shown.
import '@fontsource-variable/noto-sans-gurmukhi'
import './index.css'
import Root from './Root.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
