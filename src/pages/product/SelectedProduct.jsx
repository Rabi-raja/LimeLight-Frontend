import React, { useContext, useEffect, useState } from 'react'
import { limelightContext } from '../../assets/Context'  
import { Link, useParams } from 'react-router-dom'
import axios from 'axios'
import { ImCross } from "react-icons/im";
import Header from '../../components/Header';
import Video from '../../components/Video';
import Navbar from '../../components/Navbar';

const SelectedProduct = () => {
  const { id } = useParams()
  const { selectedProduct, setSelectedProduct } = useContext(limelightContext)

  const [selectedIndex, setSelectedIndex] = useState(0)
  const {addDel, setAddDel} = useContext(limelightContext)
  const [modal, setModal] = useState(false)

  useEffect(() => {
    axios.get(`http://localhost:8000/api/v1/carpro/get-product/${id}`)
      .then(response => setSelectedProduct(response.data.data))
      .catch(() => console.log("Failed to fetch Product."))
  }, [id])

  if (!selectedProduct) return <p>Loading...</p>

  return (
    <div>
      <Navbar />
      <Header />
   
    <div className="flex justify-center px-4">
      <div className="flex w-full max-w-7xl gap-5">

        {/* Left column: thumbnails + description */}
        <div className="w-1/3 flex flex-col gap-3 m-5">
          <div className="flex gap-2 w-full">
            {selectedProduct.images?.map((item, index) => (
              <div key={index}>
                <img
                  onClick={() => setSelectedIndex(index)}
                  className="w-[10vw] border-transparent rounded-2xl cursor-pointer"
                  src={`http://localhost:8000/uploads/${item}`}
                />
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="font-bold underline">Description</h2>
            <h1>{selectedProduct.title}</h1>
            <p>{selectedProduct.description}</p>
          </div>
          <p>Price: {selectedProduct.price}</p>
          <p>Size: {selectedProduct.size}</p>
        </div>

        {/* Middle column: large selected image */}
        <div className="w-1/3 flex justify-center items-center">
          {selectedProduct.images?.length > 0 ? (
            <img
              className="w-full max-w-[30vw] my-5 rounded-2xl object-contain"
              src={`http://localhost:8000/uploads/${selectedProduct.images[selectedIndex]}`}
              alt="selected product"
            />
          ) : (
            <p>No image found.</p>
          )}
        </div>

        {/* Right column: details + quantity */}
        <div className="w-1/3 flex flex-col gap-5 mt-5">
          <div>
            <h1>{selectedProduct.title}</h1>
            <p>{selectedProduct.description}</p>
            <p>Rs: {selectedProduct.price}</p>
          </div>

          <div>
            <p>Quantity:</p>
            <div className="flex justify-center items-center rounded-2xl">
              <button
                className="text-2xl border-2 rounded-l-2xl border-gray-500 p-3"
                onClick={() => setAddDel(pre => Number(pre) + 1)}
              >
                +
              </button>
              <input
                className="text-center border-y-2 border-gray-500 py-4 w-20"
                type="text"
                value={addDel}
                onChange={(e) => setAddDel(e.target.value)}
              />
              <button
                className="text-2xl border-2 rounded-r-2xl border-gray-500 p-3"
                onClick={() => setAddDel(prev => (prev > 1 ? Number(prev) - 1 : Number(prev)))}
              >
                -
              </button>
            </div>
          </div>

          <div>
            <button
              className="bg-black w-full rounded-2xl border-transparent p-3 text-white"
              onClick={() => setModal(true)}
            >
              Add to cart
            </button>
          </div>

        </div>

      </div>

    
      {modal && (
        <div className="fixed inset-0 bg-gray-200 z-40 flex justify-center items-center">
          <div className="bg-white w-[42%] p-2 rounded-2xl">
            <div className='flex justify-between'>
            <p className="underline p-2">The Item Has Been Added To Your Cart.</p>
<span onClick={()=> setModal(false)}><ImCross /></span>
</div>
            <div className="flex gap-5">
              <img
                className="w-32"
                src={`http://localhost:8000/uploads/${selectedProduct.images[selectedIndex]}`}
                alt=""
              />

              <div className="flex flex-col">
                <p>{selectedProduct.title}</p>
                <p>{selectedProduct.description}</p>

                <div>
                  <button className="bg-green-700 text-white w-[15vw] p-4 mt-10">
                    CONTINUE SHOPPING
                  </button>
                </div>
              </div>

              <div className="flex flex-col">
                <Link to='/shopping-cart' className="w-[15vw] bg-black text-white p-3 my-4 text-center">
                  VIEW CART
                </Link>
                <button className="bg-black text-white p-3">
                  CHECKOUT
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
    </div>
  )
}

export default SelectedProduct
