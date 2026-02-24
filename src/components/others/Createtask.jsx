import React, { useContext, useState } from 'react'
import { AuthContext } from '../../assets/AuthProvider'

const Createtask = () => {
  const [userData,setUserData] = useContext(AuthContext)

  const [taskTittle, setTaskTittle] = useState('')
  const [taskDescription, setTaskDescription] = useState('')
  const [taskDate, setTaskDate] = useState('')
  const [asignTo, setAsignTo] = useState('')
  const [category, setCategory] = useState('')
  const [newtask, setNewTask] = useState({})
  const submitHandler = (e)=>{
e.preventDefault()
setNewTask({taskTittle,taskDate,taskDescription,category,active:false,newTask:true,faield:false,completed:false})
const data = userData


data.forEach(function (elem) {

  if(asignTo == elem.firstname){
    elem.tasks.push(newtask)
    elem.taskNumbers.newTask = elem.taskNumbers.newTask+1

  }
  setUserData(data)
  console.log(data)
  
});

setAsignTo('')
setCategory('')

setTaskDate('')
setTaskDescription('')
setTaskTittle('')


  }
  return (
  <div >

  <div className="w-full bg-[#242424] mt-10 p-6 rounded-xl shadow-lg">
    <h2 className="text-xl mb-6 font-semibold">Create New Task</h2>

    <form  onSubmit={(e)=>{
      submitHandler(e)
    }}className="flex gap-10">

      {/* LEFT SIDE */}
      <div className="w-1/2 space-y-4">

        <div>
          <label className="text-sm text-gray-300">Task Title</label>
          <input
          value={taskTittle}
          onChange={(e)=>{
            setTaskTittle(e.target.value)
          }}
            type="text"
            placeholder="Make a UI design"
            className="w-full mt-1 px-3 py-2 rounded bg-transparent border border-gray-600 outline-none focus:border-blue-400 text-sm"
          />
        </div>

        <div>
          <label className="text-sm text-gray-300">Date</label>
          <input
            value={taskDate}
          onChange={(e)=>{
            setTaskDate(e.target.value)
          }}
            type="date"
            className="w-full mt-1 px-3 py-2 rounded bg-transparent border border-gray-600 outline-none focus:border-blue-400 text-sm"
          />
        </div>

        <div>
          <label className="text-sm text-gray-300">Assign To</label>
          <input
            value={asignTo}
          onChange={(e)=>{
            setAsignTo(e.target.value)
          }}
            type="text"
            placeholder="Employee Name"
            className="w-full mt-1 px-3 py-2 rounded bg-transparent border border-gray-600 outline-none focus:border-blue-400 text-sm"
          />
        </div>

        <div>
          <label className="text-sm text-gray-300">Category</label>
          <input
            value={category}
          onChange={(e)=>{
            setCategory(e.target.value)
          }}
            type="text"
            placeholder="Design, Web, etc"
            className="w-full mt-1 px-3 py-2 rounded bg-transparent border border-gray-600 outline-none focus:border-blue-400 text-sm"
          />
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-1/2 flex flex-col">

        <label className="text-sm text-gray-300">Description</label>
        <textarea
          value={taskDescription}
          onChange={(e)=>{
            setTaskDescription(e.target.value)
          }}
          rows="10"
          placeholder="Enter task details..."
          className="w-full mt-1 px-3 py-2 rounded bg-transparent border border-gray-600 outline-none focus:border-blue-400 text-sm resize-none"
        />

        <button className="mt-4 bg-blue-500 hover:bg-blue-600 transition px-4 py-2 rounded text-sm font-medium">
          Create Task
        </button>
      </div>

    </form>
  </div>
</div>
  )
}

export default Createtask