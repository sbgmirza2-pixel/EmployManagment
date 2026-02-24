import React from 'react'

const CompleteTask = ({data}) => {
  return (
     <div className='flex flex-col shrink-0 rounded-xl w-72 h-full p-5 bg-green-600'>
    
    {/* Top Row */}
    <div className='flex justify-between items-center'>
      <h3 className='bg-red-500 text-sm px-3 py-1  rounded'>
        {data.catagories}
      </h3>
      <h4>{data.date}</h4>
    </div>

    {/* Content */}
    <h2 className='mt-8 font-bold text-2xl'>{data.tittle}</h2>
    <p className='mt-3'>{data.discription}</p>
<div className='mt-2'>
    <button className='w-full bg-blue-800 text-sm'>
Completed
    </button>
</div>
  </div>
  )
}

export default CompleteTask