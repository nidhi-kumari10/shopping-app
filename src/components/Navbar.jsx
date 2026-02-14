import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='p-5 pr-10 flex justify-between items-center shadow-md bg-orange-200 text-red-700 h-18 fixed w-full z-10'>
      <div className='flex items-center'>
        <img src="https://editzstock.com/wp-content/uploads/2022/07/Bholenath-hd-png-1024x1024.png" alt="" className='h-25'/>
        <h1 className='text-2xl font-bold '>Bol Bam Store</h1></div>
      <div className='flex gap-10 text-lg font-semibold'>
        <Link to="/" className='hover:border-b-2 hover:text-red-800 active:scale-95'>Home</Link>
        <Link to="/products" className='hover:border-b-2 hover:text-red-800 active:scale-95'>Products</Link>
        <Link to="/cart" className='hover:border-b-2 hover:text-red-800 active:scale-95'>Cart</Link>
       
      </div>
    </div>
  )
}

export default Navbar
