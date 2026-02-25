import React from 'react'
import {instamartGroceries} from '../Utils/instamart'
const InstamartGroceries = () => {
  return (
    <div className='w-[80%] mx-auto'>
        <h1 className='text-2xl mb-8 font-bold'>{instamartGroceries.card.header.title}</h1>
        <div className='flex gap-5 overflow-x-auto'>
            {
                instamartGroceries.card.imageGridCards.info.map((obj)=>(
                    <div className='flex flex-col flex-nowrap shrink-0 gap-3 text-1xl items-center '>
                    <img src={`https://media-assets.swiggy.com/swiggy/image/upload/${obj.imageId}`} className='w-[144px]' alt="" />
                    <h1 className='font-bold text-center'>{obj.description}</h1>
                    </div>
                ))
            }
        </div>
    </div>
   
  )
}

export default InstamartGroceries