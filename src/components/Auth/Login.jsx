import React, { useState } from 'react'

const Login = ({handleLogin}) => {
   

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const submitHandler = (e)=>{
        e.preventDefault()
handleLogin(email,password)
setEmail("")
setPassword("")


    }
  return (
    <div className='flex h-screen w-screen items-center justify-center'>
        <div className=' border-2  rounded-2xl border-r-emerald-600 p-20'>
            <form 

            onSubmit={(e)=>{
        submitHandler(e)
            }}
            className=' flex flex-col justify-center items-center'>

                <input 
                value={email}
                onChange={(e)=>{
                    setEmail(e.target.value)

                }}
                 required className = 'outline-none bg-transparent border-2 border-emerald-600 font-medium  py-2 px-6 rounded-full text-lg placeholder: text-gray-400 'type="email" placeholder='Enter Your Email' /> 
                
                <input
                value={password}

                onChange={(e)=>{
                    setPassword(e.target.value)
                }}
                 required className = 'outline-none bg-transparent border-2 border-emerald-600 font-medium  py-2 px-6 rounded-full text-lg placeholder:text-gray-400 mt-3'type="password" placeholder='Password' />
                <button className=' text-white border-none outline-none bg-emerald-600 hover:bg-emerald-800 
                text-lg py-2 px-8 w-full rounded-full mt-7'>Log in</button>
            </form>
 
        </div>

                                 <div className=' absolute mt-120 bg-gray-400 rounded-2xl px-2 py-3 text-sm text-black '> <h3 className=''>Demo Admin:</h3>
        <h4>admin@example.com password: 123</h4>
<h3>Demo Employee:</h3>
<h4>employee2@example.com password: 123</h4>
</div>


    </div>
  )
}

export default Login