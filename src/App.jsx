
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Pnf from './pages/Pnf'
import Products from './pages/Products'
import ViewProducts from './pages/ViewProducts'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import LandingPage from './pages/LandingPage'
import Footer from './components/Footer'

function App() {
 

  return (
    <>
     
         <Header/>
    <Routes>
    <Route path='/' element={<LandingPage/>}/>
    <Route path='/products' element={<Products/>}/>
    <Route path='/viewproducts/:id' element={<ViewProducts/>}/>
        <Route path='/wishlist' element={<Wishlist/>}/>

    <Route path='/cart' element={<Cart/>}/>

    <Route path='*' element={<Pnf/>}/>
    </Routes>
    <Footer/>

    </>
  )
}

export default App
