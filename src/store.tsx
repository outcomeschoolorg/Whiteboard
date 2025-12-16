import { configureStore } from "@reduxjs/toolkit";
import { loginReducer } from "./Slices/UserSlices";
import { adminReducer } from "./Slices/AdminSlices";


const store = configureStore({
    reducer :{
        login: loginReducer,
        loginAdmin: adminReducer
    }
})

export default store