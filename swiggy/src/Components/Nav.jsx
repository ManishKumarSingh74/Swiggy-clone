import React from 'react'

const Nav = () => {
  return (
    <div className='w-[80%] mx-auto flex justify-between py-5 items-center'>
      <div className='bg-[#ff5200] rounded-lg py-1'>
        <img className='w-[160px] h-[40px] object-contain' src="https://res.cloudinary.com/dutdah0l9/image/upload/v1720058694/Swiggy_logo_bml6he.png" alt="img" />
      </div>
        <div className='flex gap-3 text-lg'>
            <p>Swiggy Corporate</p>
            <p>Search</p>
            <p>Offers</p>
            <p>Help</p>
            <p>Sign In</p>
            <p>Cart</p>
        </div>
    </div>
  )
}

export default Nav