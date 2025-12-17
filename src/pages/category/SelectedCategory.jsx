import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useParams } from 'react-router-dom'
import Header from '../../components/Header'
import Video from '../../components/Video'
import Navbar from '../../components/Navbar'

const SelectedCategory = () => {
  const { categoryId } = useParams()
  const [category, setCategory] = useState(null)
  const [products, setProducts] = useState([])

  useEffect(() => {
    // Fetch category info
    axios.get(`http://localhost:8000/api/v1/carpro/get-category/${categoryId}`)
      .then(response => setCategory(response.data.data))
      .catch(() => console.log("Failed to fetch category"))

    // Fetch products in category
    axios.get(`http://localhost:8000/api/v1/carpro/get-products-by-category/${categoryId}`)
      .then(response => setProducts(response.data.data))
      .catch(() => console.log("Failed to fetch products"))
  }, [categoryId])

  if (!category) return <p>Loading category...</p>

  return (
    <div>
      <Navbar />
     <Header />
     <div className='w-full'>
       <Video />
     </div>
    
      
      <h2 className='text-3xl text-center font- my-5 py-5'>Products in this category:</h2>
      {products.length === 0 && <p>No products found.</p>}
      <div className='flex gap-5 justify-center items-center flex-wrap my-5'>
        {products.map(product => (
          <div key={product._id} >
           
            {product.images && product.images.length > 0 && (
              <img className='w-[17vw] my-5 border-gray-600 border-2 rounded-2xl'  src={`http://localhost:8000/uploads/${product.images[0]}`} alt={product.title}  />
            
            )}
             <h3 className='text-xl my-2 '>{product.title}</h3>
            <p>Price: {product.price}</p>
            <Link to={`/selected-product/${product._id}`}>View</Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SelectedCategory
