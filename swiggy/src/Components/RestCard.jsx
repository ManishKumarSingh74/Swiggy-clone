import React from 'react'
import RestCardInfo from './RestCardInfo'
import { useState } from 'react'
const RestCard = ({data}) => {
    const [isOpen,setIsOpen]=useState(true)
    

    if(data?.categories){
        return (
            <div>
                {
            data?.categories?.map((obj)=>(
                <RestCard data={obj}/>
            ))
            }
            </div>
        )
    }
    if(!isOpen){
        return <div className='w-[60%] mx-auto mb-5'>
        <div className='flex justify-between'>
         <h1 className='text-2xl font-bold'>{data.title}</h1>
         {isOpen
         ?<img src="/public/downpng.png" alt="img" className='w-7' onClick={()=>{setIsOpen(!isOpen)}}/>
         :<img src="/public/up.png" alt="img" className='w-7' onClick={()=>{setIsOpen(!isOpen)}}/>
         }
         </div>
         <div className='h-3 bg-gray-100 mt-2 rounded-sm'></div>
         </div> 
     }

  return (
    <div className='w-[60%] mx-auto mb-5'>
        
        <div className='flex justify-between'>
        <h1 className='text-2xl font-bold'>{data.title}</h1>
        {isOpen
        ?<img src="/public/downpng.png" alt="img" className='w-7' onClick={()=>{setIsOpen(!isOpen)}}/>
        :<img src="/public/up.png" alt="img" className='w-7' onClick={()=>{setIsOpen(!isOpen)}}/>
        }
        </div>
        {
            data?.itemCards?.map((obj)=>(
                <RestCardInfo data={obj}/>
            ))
        }
        <div className='h-3 bg-gray-100 mt-2 rounded-sm'></div>
    </div>
  )
}

export default RestCard