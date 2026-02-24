import React from 'react'

const Tasknumber = ({data}) => {
  return (
    <div className='flex w-scren justify-between gap-5'>
        <div className='rounded-xl  w-[45%] py-6 px-9 bg-red-300 mt-10'>
            <h2 className='text-3xl font-semibold'>{data.taskNumbers.newTask}</h2>
            <h1 className='text-2xl font-semibold'>New Task</h1>

        </div>
          <div className='rounded-xl  w-[45%] py-6 px-9 bg-amber-300 mt-10'>
            <h2 className='text-3xl font-semibold'>{data.taskNumbers.complete}</h2>
            <h1 className='text-2xl font-semibold'>Complete Task</h1>

        </div>
          <div className='rounded-xl  w-[45%] py-6 px-9 bg-green-300 mt-10'>
            <h2 className='text-3xl font-semibold'>{data.taskNumbers.active}</h2>
            <h1 className='text-2xl font-semibold'>Accepted Task</h1>

        </div>
          <div className='rounded-xl  w-[45%] py-6 px-9 bg-blue-300 mt-10'>
            <h2 className='text-3xl font-semibold'>{data.taskNumbers.failed}</h2>
            <h1 className='text-2xl font-semibold'>Failed Task</h1>

        </div>

    </div>
  )
}

export default Tasknumber