import './global.css'

import { Helmet, HelmetProvider } from 'react-helmet-async'
import { RouterProvider } from 'react-router-dom'

import { ThemeProvider } from './components/theme/theme-provider'
import { router } from './routes'
export function App() {
  return (
    <HelmetProvider>
      <ThemeProvider storageKey="protalServibras_-theme" defaultTheme="dark">
        <Helmet titleTemplate="%s | Portal Servibras" />
        <RouterProvider router={router} />
      </ThemeProvider>
    </HelmetProvider>
  )
}
