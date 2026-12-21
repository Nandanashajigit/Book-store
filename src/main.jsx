import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import {GoogleOAuthProvider} from '@react-oauth/google'
import ShareContext from './contextAPI/ShareContext.jsx'
import AuthGuard from './contextAPI/AuthGuard.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
   <BrowserRouter>
   <GoogleOAuthProvider clientId='333744102505-he04bth620latptm6bf9dpjhfqel93tj.apps.googleusercontent.com' >
    <ShareContext>
      <AuthGuard>
        <App />
      </AuthGuard>
    
    </ShareContext>
   </GoogleOAuthProvider>
    
   </BrowserRouter>
  </StrictMode>,
)
