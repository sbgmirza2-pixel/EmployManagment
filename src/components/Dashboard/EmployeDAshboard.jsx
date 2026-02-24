import React from 'react'
import Navbar from '../others/Navbar'
import Tasknumber from '../others/Tasknumber'
import Tasklist from '../Tasklist/Tasklist'

const EmployeDAshboard = (props) => {

  return (
    <div className='p-10 bg-[#1c1c1c] h-screen '>
     
        <Navbar changeUser={props.changeUser} data={props.data}/>
        <Tasknumber data={props.data}/>
        <Tasklist data={props.data}/>
    </div>

  )
}

export default EmployeDAshboard