import React from 'react'
import ReactDOM from 'react-dom/client'
import { Toaster } from 'react-hot-toast'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    {/* Needed so toast.success / toast.error messages actually show on screen */}
    <Toaster position="top-right" />
  </React.StrictMode>,
)
