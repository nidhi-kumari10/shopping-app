import Navbar from './components/Navbar'
import { Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import Products from './Pages/Products'
import MenProducts from './Pages/MenProducts'
import WomenProducts from './Pages/WomenProducts'
import KidsProducts from './Pages/KidsProducts'
import Footer from './components/Footer'
import Accessories from './components/Accessories'
import Beauty from './Pages/Beauty'
import Discount50 from './Pages/Discount50'
import Discount20 from './Pages/Discount20'
import Cart from './Pages/Cart'
import ProductDetails from "./Pages/ProductDetails";
import Checkout from './Pages/Checkout'
import OrderSucess from './Pages/OrderSucess'


const App = () => {
  return (
    <div>
      <Navbar/>
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/products' element={<Products/>}/>
         <Route path ='/men' element={<MenProducts/>}/>
         <Route path ='/women' element={<WomenProducts/>}/>
         <Route path ='/kids' element={<KidsProducts/>}/>
        <Route path='/accessories' element={<Accessories/>}/>
        <Route path='/beauty' element={<Beauty/>}/>
        <Route path='/discounts' element={<Discount50/>}/>
        <Route path='/discount20' element={<Discount20/>}/>
        
       <Route path='/cart' element={<Cart/>}/>
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path ='checkout' element={<Checkout/>}/>
      <Route path='/order-success' element={<OrderSucess/>}/>
    
  
     </Routes>
     <Footer/>

    </div>
  )
}

export default App
