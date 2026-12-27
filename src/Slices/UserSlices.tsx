// import { createSlice } from '@reduxjs/toolkit';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

const loginSlice = createSlice({
    initialState: {
        loginUser: {}
    },
    name: "login",
    reducers: {
        setuser:(state:any ,actions:PayloadAction<any>)=>{
            state.loginUser = actions.payload
        }
    }
})
    

export const loginReducer = loginSlice.reducer;
export const {setuser } = loginSlice.actions