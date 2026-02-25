import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <div className='bg-[#ff5200] '>
   <header className='flex justify-between container mx-auto py-10 '>
    <img className='w-[160px] h-[40px] object-contain' src="https://res.cloudinary.com/dutdah0l9/image/upload/v1720058694/Swiggy_logo_bml6he.png" alt="" />
    <div className='flex gap-5 items-center text-white'>
        <a href="#">Swiggy Corporate</a>
        <a href="#">Parterner with us</a>
        <a href="#" className='text-white px-5 py-3 font-bold rounded-2xl border-1 border-amber-50 '>Get the App</a>
        <a href="#" className='bg-black py-3 px-6 text-base rounded-2xl text-white'>Sign</a>
    </div>
   </header>
   <div className='relative pt-[64px] pb-[32px]'>
   <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png" alt="" className='absolute left-0 top-0 w-[250px] h-[450px] object-cover'/>
   <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png" alt="" className='absolute right-0 top-0 w-[250px] h-[450px] object-cover'/>
    <h1 className='text-5xl text-white font-bold w-[60%] mx-auto text-center leading-14'>Order food & groceries. Discover best restaurants. Swiggy it!</h1>
   </div>

   <div className='flex gap-5'>
    <div className='flex gap-5 mx-auto'>
    <input type="text" placeholder='Delhi, India' className='bg-white py-4 px-3 w-[250px] rounded-2xl'/>
    <input type="text" placeholder='Search for restaurant, item or more' className='bg-white py-4 px-3 w-[400px] rounded-2xl'/>
    </div>
   </div>

   <div className='flex gap-5 justify-center py-[32px]'>
    <Link to="/restourant">
    <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/8/1/fa01e85b-3057-482d-9523-5289722b1df2_Food4BU.png" alt="" className='w-70 '/>
    </Link>
    <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/8/1/fa01e85b-3057-482d-9523-5289722b1df2_Food4BU.png" alt="" className='w-70'/>
    <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/8/1/fa01e85b-3057-482d-9523-5289722b1df2_Food4BU.png" alt="" className='w-70'/>
    <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/8/1/fa01e85b-3057-482d-9523-5289722b1df2_Food4BU.png" alt="" className='w-70'/>
   </div>

   </div>
  )
}

export default Header