import React, { Suspense } from 'react' // <-- Import Suspense
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'
import './i18n' 


createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Suspense fallback={<div>Loading...</div>}> 
      <HashRouter>
        <App />
      </HashRouter>
    </Suspense>
  </React.StrictMode>
)