import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router-dom';
import { MoviesContext } from '../contexts/moviesContextProviders';
import { useContext } from 'react';
import { useSelector } from 'react-redux';
import { Box, Card, Grid, Typography, Button } from "@mui/material";
const Details = () => {
    const [movieDetails, setMovieDetails] = useState({})
    // const {movies,setMovies} = useContext(MoviesContext)
    const movies =useSelector(state=>state.movies.movies)

    const { id } = useParams()
    useEffect(()=> {
        // axios.get(`https://api.themoviedb.org/3/movie/${id}?api_key=f7034b1b613cf3902098cac7a168f98a`).then(res => setMovieDetails(res.data))
        //  let response = await axios.get('http://localhost:3000/movies')
        // setMovies(response.data)
        setMovieDetails(movies.find((movie)=>movie.id.toString()===id))
    }, [movies,id])
    
    if (!movieDetails) return <h2>Loading...</h2>
  return (
    <Box sx={{ my: 5, px: 2 }} >
      <Card sx={{ p: 3, boxShadow: 3}}>
        <Grid container spacing={2} alignItems="center" >
          
          <Grid item xs={12} md={4} textAlign="center">
            <Box
              component="img"
              src={`https://image.tmdb.org/t/p/w500${movieDetails.poster_path}`}
              alt={movieDetails.title}
              sx={{
                maxWidth: "500px",
                maxHeight: "350px",
                objectFit: "cover",
                borderRadius: 2,
              }}
            />
          </Grid>

          <Grid item xs={12} md={8}>
            <Typography variant="h5" fontWeight="bold" gutterBottom>
              {movieDetails.title}
            </Typography>

            <Typography sx={{ mb: 1 }}>
              date: {movieDetails.release_date}
            </Typography>

            <Typography sx={{ mb: 1 }}>
              vote_average: {movieDetails.vote_average}
            </Typography>

            <Typography sx={{ mb: 1 }}>
              popularity: {movieDetails.popularity}
            </Typography>

            <Typography color="text.secondary" sx={{ mt: 2 }}>
              overview: {movieDetails.overview}
            </Typography>

            <Button
              variant="contained"
              color="error"
              sx={{ mt: 2 }}
            >
              Watch
            </Button>
          </Grid>

        </Grid>
      </Card>
    </Box>
  );
};



export default Details;
