import React, { cache, useContext, useEffect, useState } from 'react';
import axios from 'axios';
import View from '../components/view';
import { v4 as uuidv4 } from "uuid"
import { useLoaderData, useNavigate } from 'react-router-dom';
import { MoviesContext } from '../contexts/moviesContextProviders';
import Swal from 'sweetalert2';
import { useDispatch, useSelector } from 'react-redux';
import { DeleteMovieAction, moviesAction } from '../redux/slices/moviesSlice';
import { Autocomplete, Box, TextField } from '@mui/material';
import Hero from '../components/hero';
const Home = () => {
    // const {movies,setMovies} = useContext(MoviesContext)

    // useEffect(()=>{
    //     // axios.get('https://api.themoviedb.org/3/movie/popular?api_key=f7034b1b613cf3902098cac7a168f98a').then(res => setMovies( res.data.results ))
    // },[])
    // console.log(movies)
    const navigate = useNavigate()
    const dispatch = useDispatch()
    useEffect(() => {
        dispatch(moviesAction())
    }, [dispatch])
    const movies = useSelector(state => state.movies.movies)
    const [filteredMovies, setfilteredMovies] = useState([])
    useEffect(() => {
        setfilteredMovies(movies);
    }, [movies]);
    const handleSearch = (event, value) => {
        const filtered = movies.filter((movie) => movie.title.toLowerCase().includes(value.toLowerCase()))
        setfilteredMovies(filtered)
    }

    const deleteFunction = async (id, favMovieEntry) => {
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
        <>  <Box sx={{ }}>
            <Hero></Hero>
            <Box  sx={{ display: 'flex',  gap: 2, justifyContent: 'center' ,backgroundColor:'rgba(253, 107, 3, 0.91)' ,padding:'10px' }}  >
                <Autocomplete color='warning'
                    options={filteredMovies}
                    getOptionLabel={(option) => option.title}
                    onInputChange={handleSearch}
                    renderInput={(params) => (
                        <TextField color='warning' {...params} label="Search movie" />
                    )}
                  sx={{width:{ xs: '300px', md: '500px' ,backgroundColor:'white' } }}
                />
            </Box>
            <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "center", padding: "50px", gap: "20px",backgroundColor:'black' ,minHeight:'1000px' }}>
                {
                    filteredMovies.map((movie) => { return <View key={movie.id} id={movie.id} title={movie.title} popularty={movie.popularity} vote_average={movie.vote_average} poster_path={movie.poster_path} deletefun={deleteFunction} ></View> })
                }
            </Box>
            </Box>
        </>
    );
}

export default Home;


