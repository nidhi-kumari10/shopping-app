
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { CartProvider } from './context/CartContext.jsx'
import { Toaster, toast } from "react-hot-toast";


createRoot(document.getElementById('root')).render( 
  <BrowserRouter>
  <CartProvider>
    <App />
     <Toaster position="top-center" />
  </CartProvider>
</BrowserRouter>

)