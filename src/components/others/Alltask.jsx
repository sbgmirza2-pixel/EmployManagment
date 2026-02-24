import React, { useContext } from 'react'
import { AuthContext } from '../../assets/AuthProvider'

const Alltask = () => {
   const [userData,setUserData] = useContext(AuthContext)
  return (
    <div className='bg-[#1c1c1c] p-5 rounded mt-5'>
        <div className='bg-red-400 mb-2 py-2 px-4 flex justify-between rounded'>
            <h2 className='flex-1 text-sm font-medium'>Employee Name</h2>
            <h3 className='flex-1 text-sm font-medium'>New Task</h3>
            <h5 className='flex-1 text-sm font-medium'>Active Task </h5>
              <h5 className='flex-1 text-sm font-medium'>Complete Task </h5>
                <h5 className='flex-1 text-sm font-medium'>Faield Task </h5>
        </div>

<div className=''>
    {userData.map(function(elem,idx){
        return <div  key={idx} className='border-2 border-emrald-500 mb-2 py-2 px-4 flex justify-between rounded'>
            <h2 className='flex-1'>{elem.firstname}</h2>
            <h3 className='flex-1 text-sm font-medium text-blue-600'>{elem.taskNumbers.newTask}</h3>
            <h5 className='flex-1 text-sm font-medium text-yellow-400'>{elem.taskNumbers.active}</h5>
             <h5 className='flex-1 text-sm font-medium text-white'>{elem.taskNumbers. complete}</h5>
             <h5 className='flex-1 text-sm font-medium text-red-600'>{elem.taskNumbers.failed}</h5>


        </div>
    })}
</div>
    </div>
  )
}

export default Alltask