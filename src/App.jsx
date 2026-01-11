import { Routes, Route } from 'react-router'
import './App.css'
import Header from './pages/Header'
import HomePage from './pages/HomeComponents/Home'
import SingleProductDetail from './pages/ProductComponents/ProductCard'
import ShopPage from './pages/ProductComponents/Shop'
import CartPage from './pages/CartPageComponents/addToCartPage'


function App() {

  return (
    <>
      {/* <SingleProductPage /> */}
      <Header/>
      <Routes>
        <Route path='/' element={<HomePage/>} />
        <Route path='/shop' element={<ShopPage/>} />
        <Route path='/productDetails' element={<SingleProductDetail/>} />
        <Route path='/cartPage' element={<CartPage/>} />
      </Routes>
    </>
  )
}

export default App
