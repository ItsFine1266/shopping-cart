import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import './styles/home.css'
import './styles/store.css'
import App from './components/App.jsx'

createRoot(document.getElementById('root')).render(  
  <StrictMode>
    <App></App>
  </StrictMode>
)
