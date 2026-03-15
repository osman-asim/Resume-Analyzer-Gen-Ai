import { USER_API } from '@/Api'
import axiosInstance from '@/lib/axios'
import { setuser } from '@/redux/user.slice'
import axios from 'axios'
import React from 'react'

const Logout = () => {
    const Logouthandler=async()=>{
        const response=await axiosInstance.get(`/user/logout`)
        if(response.data.success){
            alert(response.data.message)
        }

    }
  return (
    <div>
      <button onClick={Logouthandler}>LogOut</button>
    </div>
  )
}

export default Logout
