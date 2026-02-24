import React from 'react'

const AcceptTask = ({data}) => {
 
  
  return (
    <div className='flex flex-col shrink-0 rounded-xl w-72 h-full p-5 bg-blue-600'>
    
    {/* Top Row */}
    <div className='flex justify-between items-center'>
      <h3 className='bg-red-500 text-sm px-3 py-1  rounded'>
       {data.catagories}
      </h3>
      <h4>{data.date}</h4>
    </div>

    {/* Content */}
    <h2 className='mt-8 font-bold text-2xl'>{data.tittle}</h2>
    <p className='mt-3'>{data.discription} </p>
    <div className='flex justify-between mt-4'>
        <button className='bg-green-600 py-1 px-2 text-sm'>Mark as completed</button>
        <button className='bg-red-600 py-1 px-2 text-sm'>Mark as faield </button>

    </div>

  </div>
  )
}

export default AcceptTask