import React from 'react'

const Newtask = ({data}) => {
  return (
    <div className='flex flex-col shrink-0 rounded-xl w-72 h-full p-5 bg-purple-600'>
    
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
    <div className='mt-4  '>
        <button className='bg-pink-600 py-1 px-2 text-sm'>Accept Task</button>
    </div>

  </div>
  )
}

export default Newtask