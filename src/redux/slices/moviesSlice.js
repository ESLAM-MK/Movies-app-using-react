import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
export const moviesAction=createAsyncThunk("movies/getAllMovies",async()=>{
    let response=await axios.get("http://localhost:3000/movies")
    return response.data
})
export const DeleteMovieAction=createAsyncThunk("movies/deleteMovie",async(id)=>{
    try{
        await axios.delete(`http://localhost:3000/movies/${id}`)
        return id
    }catch(error){
        console.log(error)
    }
})
export const updateMovieAction =createAsyncThunk("movies/updateMovie",async(movie)=>{
    try{
       const res =await axios.put(`http://localhost:3000/movies/${movie.id}`,movie)
        return res.data
    }catch(error){
        console.log(error)
    }
})
export const addMovieAction =createAsyncThunk("movies/addMovie",async(movie)=>{
    try {
        const res =await axios.post(`http://localhost:3000/movies`,movie)
        return res.data
    } catch (error) {
        throw new Error(error.message)
    }
})
const moviesSlice=createSlice({
    name:"users",
    initialState:{movies:[],error:false,isLoading:true},
    extraReducers:(builder)=>{
        //for get all movies 
        builder.addCase(moviesAction.fulfilled,(state,action)=>{
            state.movies=action.payload
            state.movies.isLoading=false
        })
          builder.addCase(moviesAction.rejected,(state,action)=>{
            state.error=true
        })
        builder.addCase(moviesAction.pending,(state,action)=>{
            state.isLoading=true
        })
        //for delete movie
        builder.addCase(DeleteMovieAction.fulfilled,(state,action)=>{
            state.movies=state.movies.filter((movie)=>{
               return movie.id !==action.payload
            })
            state.isLoading=false
        })
          builder.addCase(DeleteMovieAction.rejected,(state,action)=>{
            state.error=true
        })
        builder.addCase(DeleteMovieAction.pending,(state,action)=>{
            state.isLoading=true
        })
        //update movie
         builder.addCase(updateMovieAction.fulfilled,(state,action)=>{
            state.movies=state.movies.map((movie)=>{
               return movie.id ===action.payload.id? action.payload : movie
            })
            state.isLoading=false
        })
          builder.addCase(updateMovieAction.rejected,(state,action)=>{
            state.error=true
        })
        builder.addCase(updateMovieAction.pending,(state,action)=>{
            state.isLoading=true
        })
        //add movies
         builder.addCase(addMovieAction.fulfilled,(state,action)=>{
            state.movies=[...state.movies,action.payload]
            state.isLoading=false
        })
          builder.addCase(addMovieAction.rejected,(state,action)=>{
            state.error=true
        })
        builder.addCase(addMovieAction.pending,(state,action)=>{
            state.isLoading=true
        })

    }
})
export default moviesSlice.reducer