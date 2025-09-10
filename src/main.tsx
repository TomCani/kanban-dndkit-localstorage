import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'

// Respect an external theme (e.g., your hub)
// If your hub sets data-bs-theme on <html>, we just leave it alone.
const saved = localStorage.getItem('theme')
if (saved) {
  document.documentElement.setAttribute('data-bs-theme', saved)
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
