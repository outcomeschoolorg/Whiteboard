import { createSlice } from '@reduxjs/toolkit';

const studentSlice = createSlice({
    initialState: {
        loginStudent: {}
    },
    name: "loginStudent",
    reducers: {
        setStudent:(state,actions)=>{
            state.loginStudent = actions.payload
        }
    }
})
    

export const studentReducer = studentSlice.reducer;
export const {setStudent } = studentSlice.actions