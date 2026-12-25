import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { AnimationSpeedProvider } from './contexts/animation-speed-context'

// The HTML ships with prerendered content; start the app from an empty root so
// entrance animations and the saved theme behave as in a client-only render.
const container = document.getElementById('root')!
container.replaceChildren()
document.documentElement.classList.remove('app-loading')

createRoot(container).render(
  <StrictMode>
    <BrowserRouter>
      <AnimationSpeedProvider>
        <App />
      </AnimationSpeedProvider>
    </BrowserRouter>
  </StrictMode>,
)
