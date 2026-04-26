import React, { cache, useContext, useEffect, useState } from 'react';
import axios from 'axios';
import View from '../components/view';
import { v4 as uuidv4 } from "uuid"
import { useLoaderData, useNavigate } from 'react-router-dom';
import {MoviesContext} from '../contexts/moviesContextProviders';
import Swal from 'sweetalert2';
import { useDispatch, useSelector } from 'react-redux';
import { DeleteMovieAction, moviesAction } from '../redux/slices/moviesSlice';
const Home = () => {
    // const {movies,setMovies} = useContext(MoviesContext)

    // useEffect(()=>{
    //     // axios.get('https://api.themoviedb.org/3/movie/popular?api_key=f7034b1b613cf3902098cac7a168f98a').then(res => setMovies( res.data.results ))
    // },[])
    // console.log(movies)
    const navigate =useNavigate()
    const dispatch =useDispatch()
    useEffect(()=>{
        dispatch(moviesAction())
    },[dispatch])
     
    const movies =useSelector(state=>state.movies.movies)


    const deleteFunction = async (id,favMovieEntry) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, delete it!"
        }).then(async (result) => {

            if (result.isConfirmed) {
                try {
                    // await axios.delete(`http://localhost:3000/movies/${id}`);

                    // setMovies(prev => prev.filter(movie => movie.id !== id));
                        dispatch(DeleteMovieAction(id))
                        //  dispatch(deleteFavAction(favMovieEntry.id))

                    Swal.fire("Deleted!", "Movie has been deleted.", "success");
                    navigate("/home")
                } catch (err) {
                    Swal.fire({
                        icon: "error",
                        title: "Oops...",
                        text: "Something went wrong!",
                        footer: "<a href=\"#\">Why do I have this issue?</a>"
                    });
                }
            }

        });
    };
    return (
        <>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", margin: "20px", gap: "20px" }}>
                {
                    movies.map((movie) => { return <View key={movie.id} id={movie.id} title={movie.title} popularty={movie.popularity} vote_average={movie.vote_average} poster_path={movie.poster_path} deletefun={deleteFunction} ></View> })
                }
            </div>
        </>
    );
}

export default Home;


