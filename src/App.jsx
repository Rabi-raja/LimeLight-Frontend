import { BrowserRouter, Routes, Route } from 'react-router-dom'

import SelectedCategory from './pages/category/SelectedCategory.jsx'
import Index from './pages/category/index.jsx'
import SelectedProduct from './pages/product/SelectedProduct.jsx'
import ShoppingCart from './pages/cart/ShoppingCart.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/get-products-by-category/:categoryId" element={<SelectedCategory />} />
     <Route path='/selected-product/:id' element= {<SelectedProduct />}/>
     <Route path = '/shopping-cart' element = {<ShoppingCart />}/>
   
      </Routes>
    </BrowserRouter>
  )
}

export default App
