import React from 'react'
import Login from './auth/Login'
import Register from './auth/Register'
import { useSelector } from 'react-redux'
import store from './redux/store'
import Logout from './auth/Logout'
import { router } from './app.route'
import { RouterProvider } from 'react-router-dom'
const App = () => {

 

  return (

    <div>
    <RouterProvider router={router}/>
    </div>
  )
}

export default App
