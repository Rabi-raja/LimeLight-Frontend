import React from 'react'
import { limelightContext } from '../../assets/Context.jsx'
import { useContext } from 'react'
import SelectedCategory from '../category/SelectedCategory.jsx'
import Header from '../../components/Header.jsx'
import Video from '../../components/Video.jsx'
import Navbar from '../../components/Navbar.jsx'


const ShoppingCart = () => {
    
    const { selectedProduct, setSelectedProduct } = useContext(limelightContext)
   const {addDel, setAddDel} = useContext(limelightContext)
   console.log(addDel)
    return (
    <div>
        <Navbar />
        <Header />
<h1 className='text-center text-2xl my-5 font-bold'>SHOPPING CART</h1>
<div className='flex flex-col items-center'>
{selectedProduct?.images?.length>0 &&
(
    <div className='border-2 p-3 border-gray-500 gap-12 flex justify-between items-center '>
<div>
<img className='w-64' src={`http://localhost:8000/uploads/${selectedProduct.images[0]}`}/>
</div>
<div className='flex flex-col gap-4 items-start'>
<h1 className='text-2xl font-bold'>{selectedProduct.title}</h1>
<p className=''>{selectedProduct.description}</p>
<p className=''>Items total: {addDel}</p>
</div>
<div className=''>
   <p className=' my-5'>Rs. {selectedProduct.price}</p> 
   <p className='my-5 text-bold'  > Total: {selectedProduct.price*addDel}</p>
    </div>
</div>
)
}
<p className='text-left my-3'>Order Notes:</p>
<div className='border-2 border-gray-400 w-[70%] h-[18vh] my-5 '>


</div>
<p className='text-left'>PLEASE LEAVE EXTRA INSTRUCTIONS ABOVE.</p>
</div>
<div className='flex flex-col mx-70 my-5'>
    <h1 className='font-bold'>Subtotal:</h1>
    <p>Taxes, discounts and shipping calculated at checkout.</p>
</div>
    </div>
  )
}

export default ShoppingCart