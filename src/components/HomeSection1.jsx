
import { Link } from 'react-router-dom'

const HomeSection1 = () => {
  return (
    <div>
       <div className='h-screen '>
      {/* Background Image */}
      <img
        src="https://t4.ftcdn.net/jpg/06/34/09/69/360_F_634096945_nT013AXOaokOmXXU0mRlfSLmnSbbmZXw.jpg"
        alt="Shopping Banner"
        className="w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/15"></div>

      {/* Text Content */}
      <div className="absolute top-40 left-0 right-60 flex items-center justify-center text-center px-4 flex-col">
        <h1 className="text-white text-4xl md:text-6xl font-bold leading-tight">
          Picked Every Item With Care, <br />
          <span className="text-yellow-400">You Must Try.</span>
        </h1>
        <Link to="/products" className=' h-10 w-25 m-4 rounded-full bg-red-500 text-center text-white cursor-pointer active:scale-105 pt-1.5'>Shop now</Link>
      </div></div>
    </div>
  )
}

export default HomeSection1
