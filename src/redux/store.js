import { configureStore } from "@reduxjs/toolkit";
import moviesReducers from "./slices/moviesSlice"
import userReducer from './slices/usersSlice'
const store =configureStore({
    reducer:{
    movies:moviesReducers,
    users:userReducer
}
})
export default store