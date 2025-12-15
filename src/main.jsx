import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { CounterProvider } from './contexts/counterSync.jsx'
import SyncTodo from './contexts/syncTodo.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CounterProvider>
      <SyncTodo>
        <App />
      </SyncTodo>
    </CounterProvider>
  </StrictMode>,
)
