import React from 'react'

const RestCardInfo = ({data}) => {
  return (
    <>
    <div className='flex justify-between mt-5 mb-5 items-center'>
        <div className='w-[70%]'>
            <h1 className='text-lg font-bold'>{data?.card?.info?.name}</h1>
            <h2 className='text-base '>₹{data?.card?.info?.price/100}</h2>
            <p className='text-base text-green-700 flex'>
            <svg
            className="w-6 h-6 fill-green-600"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
            >
            <path d="M9.049 2.927c.3-.645 1.605-.645 1.905 0l1.525 3.78 4.173.605c.738.107 1.035 1.012.5 1.534l-3.016 2.942.712 4.15c.127.74-.651 1.299-1.305.95l-3.726-1.962-3.726 1.962c-.654.35-1.432-.21-1.305-.95l.712-4.15-3.016-2.942c-.535-.522-.238-1.427.5-1.534l4.173-.605L9.049 2.927z" />
            </svg>
                {data?.card?.info?.ratings?.aggregatedRating?.rating}</p>
            <p className='text-gray-500'>{data?.card?.info?.description}</p>
        </div>
        <div className='w-[20%] relative'>
            <img src={"https://media-assets.swiggy.com/swiggy/"+data?.card?.info?.imageId} alt="" className='w-[156px] h-[144px] rounded-2xl'/>
           <button className='w-[120px] h-[38px] border-1 border-gray-500 shadow-md text-green-700 font-bold bg-white rounded-lg absolute bottom-[-20px] left-[15px]'>Add</button>
          </div>
          
    </div>
    <hr className='border-zinc-200'/>
    </>
  )
}

export default RestCardInfo