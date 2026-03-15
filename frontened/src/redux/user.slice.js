import { createSlice } from '@reduxjs/toolkit'


export const userSlice = createSlice({
    name: 'user',
    initialState:{
user:null,
isauthentication:false
    },
    reducers: {
       setuser:(state,action)=>{
        state.user=action.payload
        state.isauthentication=action.payload?true:false
       }
        
    },
})

export const { setuser } = userSlice.actions

export default userSlice.reducer