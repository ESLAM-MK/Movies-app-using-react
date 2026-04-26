import React, { useEffect } from 'react';
import FavView from '../components/favView';
import Swal from 'sweetalert2';
import { v4 as uuidv4 } from "uuid"
import { useDispatch, useSelector } from 'react-redux';
import { DeleteMovieAction, moviesAction } from '../redux/slices/moviesSlice';

const Favourate = () => {
   
     const dispatch =useDispatch()
     const currentUser =useSelector(state=>state.users.currentUser)
    // const favMovies =useSelector(state=>state.fav.fav)
    // const 
    // const movies =useSelector(state=>state.movies.movies)
    return (
        <div>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", margin: "20px", gap: "20px" }}>
                {
                    (currentUser?.fav?.length===0)? <h1>your favourate list is empty</h1>: currentUser?.fav?.map((movie) => { return <FavView key={uuidv4()} id={movie.id} title={movie.title} popularty={movie.popularty} vote_average={movie.vote_average} poster_path={movie.poster_path}  ></FavView> })
                }
            </div>
        </div>
    );
}

export default Favourate;
