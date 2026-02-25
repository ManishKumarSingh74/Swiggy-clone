import React from 'react'
import { dineout } from '../Utils/dineout'
const Dineout = () => {
    
  return (
    <>
    <div className='w-[80%] mx-auto mt-13 text-2xl font-bold'><h1>{dineout.card.header.title}</h1></div>
    
    <div className='w-[80%] mx-auto mt-5 flex overflow-x-scroll gap-5'>
        {
            dineout.card.info[0].stackedDetails.dineoutRestaurants.restaurants.map((obj)=>(
              <div className='shrink-0 relative'>
                <img src={`https://media-assets.swiggy.com/swiggy/image/upload/${obj.info.mediaFiles[0].url}`} className='w-[326px] h-[200px]'/>
                
                <h1 className='absolute bottom-0 left-2 text-white z-10'>{obj.info.name}</h1>
                <h1 className='absolute bottom-0 right-2 text-white z-10'>{obj.info.rating.value}</h1>
                <div className='absolute bg-gradient-to-t from-black h-16 bottom-0 right-0 left-0'></div>
              </div>
            ))
        }
    </div>
    <div className='mt-18'>
      <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/m/seo/App_download_banner.png" alt="" />
    </div>
    </>
  )
}

export default Dineout