import { configureStore } from "@reduxjs/toolkit";
import { loginReducer } from "./Slices/UserSlices";
import { adminReducer } from "./Slices/AdminSlices";
import { studentReducer } from "./Slices/StudentSlices";


const store = configureStore({
    reducer :{
        login: loginReducer,
        loginAdmin: adminReducer,
        loginStudent: studentReducer
    }
})

export default store