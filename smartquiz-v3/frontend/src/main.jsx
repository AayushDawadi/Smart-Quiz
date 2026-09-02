import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import App from './App.jsx'
import { store } from './redux/store.js'
import { ThemeProvider } from './context/ThemeContext.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <ThemeProvider>
          <App />
          <Toaster
            position="top-right"
            toastOptions={{
              className: 'dark:!bg-slate-800 dark:!text-white dark:!border-slate-700',
              style: {
                background: '#fff', color: '#1e293b',
                border: '1px solid #e2e8f0', borderRadius: '16px',
                boxShadow: '0 8px 30px rgba(0,0,0,0.08)',
                fontFamily: 'Inter,sans-serif', fontSize: '14px', fontWeight: '500'
              },
              success: { iconTheme: { primary: '#6366f1', secondary: '#fff' }, style: { borderLeft: '4px solid #6366f1' } },
              error:   { iconTheme: { primary: '#EF4444', secondary: '#fff' }, style: { borderLeft: '4px solid #EF4444' } },
              loading: { iconTheme: { primary: '#6366f1', secondary: '#fff' } },
              duration: 3500,
            }}
          />
        </ThemeProvider>
      </BrowserRouter>
    </Provider>
  </React.StrictMode>,
)
