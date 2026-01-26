import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './css/index.css'
import './css/custom.scss';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; // Use .bundle for JS + Popper
import 'animate.css';
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
