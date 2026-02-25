import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Nav from './Nav'
const Restourants = () => {
    const [resData,setResData]=useState([])
    const [resFood,setResFood] = useState({})
    useEffect(()=>{

       async function fetchdata(){
            const cors = "https://cors-anywhere.herokuapp.com/"
        const data =await fetch(cors+"https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.7040592&lng=77.10249019999999&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING")
       const res = await data.json()
        setResData(res?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants)
        setResFood(res?.data?.cards[0]?.card?.card)
        }

        fetchdata()
    },[])
    console.log("resfood",resFood)
  return (
    <>
    <div className='shadow-md fixed w-[100%] bg-white'>
    <Nav/>
    </div>
    
    <div className='w-[80%] mx-auto pt-25'>
      <h1 className='text-2xl font-semibold '>{resFood?.header?.title}</h1>
      <div className='flex gap-5 overflow-x-scroll'>
        {
          resFood?.imageGridCards?.info?.map((item)=>(
            <div className='shrink-0'>
              <img src={"https://media-assets.swiggy.com/swiggy/image/upload/"+item?.imageId} alt="" className='w-[144px] h-[180px]'/>
            </div>
          ))
        }

      </div>
      <hr className='border-zinc-200 mt-10'/>
    </div>
    <div className='w-[80%] mx-auto pt-8'>
      <h1 className='text-2xl font-semibold'>Top restaurant chains in Delhi</h1>
    <div className='flex gap-3 flex-wrap justify-center mt-5' >
      {
        resData?.map((obj)=>{
         return <Link to={"/city/restourant/"+obj?.info?.id}> <div className='w-[280px]'>
            <img src={"https://media-assets.swiggy.com/swiggy/image/upload/"+obj.info.cloudinaryImageId} alt="" className='w-[273px] h-[182px] object-cover rounded-2xl'/>
            <div className='w-[95%] mx-auto mt-2'>
            <h1 className='font-bold w-[200px] text-xl'>{obj.info.name}</h1>
            <div className='flex'>
            <svg
            className="w-6 h-6 fill-green-600"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
            >
            <path d="M9.049 2.927c.3-.645 1.605-.645 1.905 0l1.525 3.78 4.173.605c.738.107 1.035 1.012.5 1.534l-3.016 2.942.712 4.15c.127.74-.651 1.299-1.305.95l-3.726-1.962-3.726 1.962c-.654.35-1.432-.21-1.305-.95l.712-4.15-3.016-2.942c-.535-.522-.238-1.427.5-1.534l4.173-.605L9.049 2.927z" />
            </svg>
            
            <span className='text-lg'>{obj.info.avgRating} </span>
            <span className='text-lg'>{obj.info.sla.slaString}</span>
            </div>
            <p className='text-lg text-gray-600'>{obj.info.cuisines.join(", ")}</p>
          </div>
          </div>
          </Link>
        })
      }
    </div>
    </div>
    </>
  )
}

export default Restourants