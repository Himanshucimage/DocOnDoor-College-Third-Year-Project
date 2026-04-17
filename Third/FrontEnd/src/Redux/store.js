import { configureStore } from "@reduxjs/toolkit";
import useReducer  from  '../Feature/userslice';

export default configureStore({
    reducer:{
        user:useReducer
    }
})