import React from 'react'
import { useNavigate } from 'react-router-dom'
import { MoveRight } from "lucide-react";

const HomeSection2 = () => {
  const navigate = useNavigate();

  return (
    <div>
      <div className='h-screen w-full bg-orange-100'>
            <div className='flex h-[50%]  gap-15 justify-center p-7'>
                <button className='w-[45%] rounded-xl relative cursor-pointer active:scale-95' onClick={() => navigate('/discount20')}>
                <img src="https://as2.ftcdn.net/v2/jpg/04/72/44/67/1000_F_472446747_AmtV7OdEJVyzVRFsVTjVHhIiFV00bMNr.jpg" alt="" className='w-full h-full bg-cover rounded-xl'/>
                <h1 className='absolute top-25 left-30 text-4xl font-bold'>20% OFF</h1>
                <p className='absolute top-35 left-30 text-xl'>On New Arrival's</p>
                  <p className='absolute top-48 left-30 text-[15px] font-semibold'>Go To Collections.<MoveRight size={40}/></p>
                </button>

                <button className='w-[45%]  rounded-xl relative cursor-pointer active:scale-95' onClick={() => navigate('/discounts')}>
                <img src="https://wallpaperaccess.com/full/1448067.jpg" alt=""className='w-full h-full bg-cover rounded-xl' />
                 <h1 className='absolute top-25 left-20 text-4xl font-bold'>50% OFF</h1>
                <p className='absolute top-35 left-20 text-xl'>On New Arrival's</p>
                <p className='absolute top-48 left-22 text-[15px] font-semibold'>Go To Collections.<MoveRight size={40}/></p>
                </button>
            </div>

            <div className=' h-[50%]  pl-20 pt-4 '>
                <h1 className='font-semibold text-xl'>Shop By Category</h1>
                <div className='gap-30 flex  justify-center pt-10'>
                <button className='h-40 w-40 flex flex-col justify-center cursor-pointer active:scale-95' onClick={() => navigate('/women')}><img src="https://1.bp.blogspot.com/-3df860veUW4/VIlI3PT1JaI/AAAAAAAABBA/rgNpy8hoWFc/s1600/Fashion%2BFor%2BWomen%2B(3).jpg" alt="" className='h-40 w-40 bg-cover rounded-full' />
                <h4 className='text-center p-2 font-semibold text-red-700'>Women</h4>
                </button>
                <button className='h-40 w-40 flex flex-col justify-center cursor-pointer active:scale-95' onClick={() => navigate('/men')}><img src="https://www.vudu.co.in/cdn/shop/files/4M6A9250.jpg?v=1735887884&width=900" alt="" className='h-40 w-40 bg-cover rounded-full' />
                <h4 className='text-center p-2 font-semibold text-red-700'>Men</h4>
                </button>
                <button className='h-40 w-40 flex flex-col justify-center cursor-pointer active:scale-95' onClick={() => navigate('/beauty')}><img src="https://images.pexels.com/photos/3018845/pexels-photo-3018845.jpeg?cs=srgb&dl=cosmetic-products-3018845.jpg&fm=jpg" alt="" className='h-40 w-40 bg-cover rounded-full' />
                <h4 className='text-center p-2 font-semibold text-red-700'>Beauty</h4>
                </button>
                <button className='h-40 w-40 flex flex-col justify-center cursor-pointer active:scale-95' onClick={() => navigate('/accessories')}><img src="https://img.freepik.com/premium-photo/photographs-fashion-accessories_883586-41792.jpg" alt="" className='h-40 w-40 bg-cover rounded-full' />
                <h4 className='text-center p-2 font-semibold text-red-700'>Accessories</h4>
                </button>
                </div>
            </div>
   </div>
    </div>
  )
}

export default HomeSection2
