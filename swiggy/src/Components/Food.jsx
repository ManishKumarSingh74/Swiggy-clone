import React from 'react'
import { imageGridCards } from '../Utils/food'
const Food = () => {
  return (
    <div className='flex gap-5 flex-wrap px-30 justify-center py-24'>
        {
            imageGridCards.map((obj)=>(
            <img src={`https://media-assets.swiggy.com/swiggy/image/upload/${obj.imageId}`} alt="" className='w-[144px]'/>
            ))
        }
       
    </div>
  )
}

export default Food