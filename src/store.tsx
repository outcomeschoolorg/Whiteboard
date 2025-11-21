import { configureStore } from "@reduxjs/toolkit";
import { loginReducer } from "./Slices/UserSlices";


const store = configureStore({
    reducer :{
        login: loginReducer,
    }
})

export default store