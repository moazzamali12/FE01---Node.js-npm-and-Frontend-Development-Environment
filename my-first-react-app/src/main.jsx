import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { TopLine } from './topline.jsx'
import './index.css'
import App from './App.jsx'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TopLine />
    <App />
  </StrictMode>,
)
