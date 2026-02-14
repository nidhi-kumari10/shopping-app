import { useNavigate } from 'react-router-dom';


const OrderSucess = () => {
  const navigate = useNavigate();
  return (
    <div className="bg-orange-100 min-h-screen flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-lg text-center flex flex-col items-center gap-4">
        <img src='https://img.icons8.com/?size=100&id=Q3pOtOlQHwFK&format=png&color=000000' alt="Checkmark" className='h-50 w-50'  />
        <p className="text-green-600 font-bold text-xl">Order Placed Successfully!</p>
      <button
  onClick={() => navigate("/")}
  className="bg-red-500 text-white px-6 py-3 rounded-md mt-6 active:scale-95 hover:bg-red-600"
>
  Continue Shopping
</button>

      </div>
    </div>
  )
}

export default OrderSucess
