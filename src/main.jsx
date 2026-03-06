import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import './styles/global.css'
import { CartProvider } from "./context/CartProvider";
import {WishlistProvider} from "./context/WishlistProvider"
import {UserProvider} from "./context/UserProvider";
import {AuthProvider} from "./context/AuthProvider"



createRoot(document.getElementById('root')).render(
  <StrictMode>
  <CartProvider>
    <WishlistProvider>
    <UserProvider>
    <AuthProvider>
    <App />
    </AuthProvider>
    </UserProvider>
    </WishlistProvider>
  </CartProvider>
</StrictMode>

)
