import React, { useState } from 'react'
import { setLocalStorage } from '../../utlis/LocalStorage'

const Navbar = (props) => {
  // const [username, setUsername] = useState('')
  // if(!props){
  // setUsername('admin')
  // }else{
  //   setUsername(props.firstname)
  // }
  const logOutUser = ()=>{
    localStorage.setItem('loggedInUser','')
    props.changeUser('')
    
    // window.location.reload()

  }

  return (
    <div className='flex items-end justify-between '>
         <h1 className='text-2xl font-medium'>Hello <br />
         <span className='text-3xl font-semibold'>{props.firstname}👋</span></h1>
        <button onClick={logOutUser} className='bg-red-600 font-medium text-lg p-2'>Log Out</button>
 
        </div>
  )
}

export default Navbar