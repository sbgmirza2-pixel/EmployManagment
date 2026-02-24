import React from 'react'
import Navbar from '../others/Navbar'
import Createtask from '../others/Createtask'
import Alltask from '../others/Alltask'

const AdimDashboard = (props) => {
  
  return (
<div className="h-full w-full p-10 bg-[#1c1c1c] text-white">
  
  <Navbar changeUser={props.changeUser}/>
  <Createtask />
  <Alltask />
</div>

  )
}

export default AdimDashboard