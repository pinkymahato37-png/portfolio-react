import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles.css'
import { AppInit } from './App'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <>
      <AppInit />
      <App />
    </>
  </React.StrictMode>
)
