import React from 'react'
import { useParams } from 'react-router-dom'
import { useEffect,useState } from 'react'
import RestCard from './RestCard'
const RestourantMenu = () => {
    const {id} = useParams()
    console.log(id)

    const [RestData, setRestData] = useState([]);

    useEffect(()=>{
    
        async function fetchData() {
           
           const proxyServer = "https://cors-anywhere.herokuapp.com/"
           const swiggyAPI = `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${id}`;
           const response = await fetch(proxyServer+swiggyAPI);
           const data = await response.json();
           const filterData = data?.data?.cards[5]?.groupedCard?.cardGroupMap?.["REGULAR"]?.cards?.filter((obj)=>('title' in obj?.card?.card))
           setRestData(filterData);
          //  data?.cards[5]?.groupedCard?.cardGroupMap?.["REGULAR"]?.cards
        }
   
        fetchData();
        
       },[])

  return (

    // <div className='w-[60%] mx-auto'>
    //   <h1 className='text-2xl font-bold'>{RestData?.card?.card?.title}({RestData?.card?.card?.itemCards?.length})</h1>
    //   {
    //     RestData?.card?.card?.itemCards?.map((obj)=>{
    //       return <><div className='flex justify-between mt-8 mb-8 items-center'>
    //         <div className='w-[70%] flex flex-col gap-2'>
    //         <h1 className='text-lg  font-bold'>{obj?.card?.info?.name}</h1>
    //         <h2 className='text-lg  font-bold'>₹{obj?.card?.info?.defaultPrice/100 || obj?.card?.info?.price/100}</h2>
    //         <p className='flex'>
    //         <svg
    //         className="w-6 h-6 fill-green-600"
    //         viewBox="0 0 20 20"
    //         xmlns="http://www.w3.org/2000/svg"
    //         >
    //         <path d="M9.049 2.927c.3-.645 1.605-.645 1.905 0l1.525 3.78 4.173.605c.738.107 1.035 1.012.5 1.534l-3.016 2.942.712 4.15c.127.74-.651 1.299-1.305.95l-3.726-1.962-3.726 1.962c-.654.35-1.432-.21-1.305-.95l.712-4.15-3.016-2.942c-.535-.522-.238-1.427.5-1.534l4.173-.605L9.049 2.927z" />
    //         </svg>
    //           {obj?.card?.info?.ratings?.aggregatedRating?.rating}({obj?.card?.info?.ratings?.aggregatedRating?.ratingCountV2})</p>
    //         <p className='text-gray-500'>{obj?.card?.info?.description}</p>
    //       </div>
    //       <div className='w-[20%] relative'>
    //         <img src={"https://media-assets.swiggy.com/swiggy/"+obj?.card?.info?.imageId} alt="" className='w-[156px] h-[144px] rounded-2xl'/>
    //         <button className='w-[120px] h-[38px] border-1 border-gray-500 shadow-md text-green-700 font-bold bg-white rounded-lg absolute bottom-[-20px] left-[15px]'>Add</button>
    //       </div>
          
    //       </div>
    //       <hr className='border-t-1 border-zinc-200'/>
    //       </>
    //     })
    //   }

    // </div>


    <div>
      {
        RestData.map((obj)=>(
          <div>
          <RestCard data={obj?.card?.card}></RestCard>
          </div>
        ))
      }
    </div>
  )
}

export default RestourantMenu