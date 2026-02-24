import React from 'react'
import AcceptTask from './AcceptTask'
import Newtask from './Newtask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

const Tasklist = ({data}) => {
  
  
  return (
<div id='tasklist' className='flex w-screen h-[55%] items-center gap-5 flex-nowrap mt-10 overflow-x-auto'>

{data.tasks.map((elem , idx)=>{
if(elem.active){
  return <AcceptTask  key={idx} data={elem}/>
}
if(elem.newtask){
  return <Newtask key={idx} data={elem}/>
}
if(elem. complete){
  return <CompleteTask key={idx} data={elem}/>
}
if(elem.failed){
  return <FailedTask key={idx} data={elem}/>
}
})

}

</div>

  )
}

export default Tasklist