import React, { useContext } from 'react'
import { FaCartArrowDown } from "react-icons/fa";
import { limelightContext } from '../assets/Context';
import { Link } from 'react-router-dom';

const Header = () => {

const {addDel, setAddDel} = useContext(limelightContext)
  return (
    <div className='w-full flex justify-between items-center bg-black py-4 px-8'>
      
      <ul className='flex gap-12 items-center text-xl text-white'>
        <li>WOMEN</li>
        <li>MEN</li>
        <li>GIRLS</li>
        <li className='text-red-600'>SALE</li>
      </ul>

      
      <div className=  'text-white relative  text-3xl cursor-pointer'>
      <Link to = '/shopping-cart'><FaCartArrowDown />
      {addDel > 0 &&
      
      (
        <span className='absolute text-sm text-center font-extrabold  top-0 -right-3 rounded-4xl bg-red-500 w-5 h-5' aria-label = {`${addDel}`}>{addDel}</span>
      )
      }
      
      </Link>  
     
</div>
    </div>
  )
}

export default Header
