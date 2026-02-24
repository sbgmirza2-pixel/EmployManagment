import React, { useEffect, useState , useContext} from 'react'
import Login from './components/Auth/Login'
import EmployeDAshboard from './components/Dashboard/EmployeDAshboard'
import AdimDashboard from './components/Dashboard/AdimDashboard'

import { AuthContext } from './assets/AuthProvider'
const App = () => {


const [user, setUser] = useState(null)
const [loggedInUserData, setLoggedInUserdata] = useState(null)



useEffect(() => {

  if (typeof window === "undefined") return

  if (!localStorage.getItem("employees")) {
    setLocalStorage()
  }
 

  const loggedInUser = localStorage.getItem("loggedInUser")

  if (loggedInUser) {
    const userData = JSON.parse(loggedInUser)

    setUser(userData.role)
    setLoggedInUserdata(userData.data || null)
  }

}, [])

const handleLogin = (email, password) => {
    password = password.toString()

  if (typeof window === "undefined") return

  const employees = JSON.parse(localStorage.getItem("employees")) || []
  const admin = JSON.parse(localStorage.getItem("admin")) || []

  const adminUser = admin.find(
    (e) => email === e.email && password === e.password
  )

  if (adminUser) {
    setUser("admin")

    localStorage.setItem(
      "loggedInUser",
      JSON.stringify({ role: "admin" })
    )

    return
  }

  const employee = employees.find(
    (e) => email === e.email && password === e.password
  )

  if (employee) {
    setUser("employee")
    setLoggedInUserdata(employee)

    localStorage.setItem(
      "loggedInUser",
      JSON.stringify({ role: "employee", data: employee })
    )

    return
  }

  alert("Invalid Credentials")
}


  return (
<>
{!user ? <Login  handleLogin={handleLogin} />: '' }
{user == "admin" ? <AdimDashboard  changeUser={setUser}/> : (user == "employee" ? <EmployeDAshboard changeUser={setUser} data={loggedInUserData}/>: null) }

</>
  )
}

export default App