import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router-dom';
import { MoviesContext } from '../contexts/moviesContextProviders';
import { useContext } from 'react';
import { useSelector } from 'react-redux';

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
        <>
            <div className="container my-5">
                <div className="card shadow-sm p-3">

                    <div className="row align-items-center">
                        <div className="col-md-4 text-center mb-3">
                            <img
                                src={`https://image.tmdb.org/t/p/w500${movieDetails.poster_path}`}
                                className="img-fluid rounded"
                                alt={movieDetails.title}
                                style={{ maxHeight: "350px" }}
                            />
                        </div>
                        <div className="col-md-8">
                            <h3 className="fw-bold mb-3">{movieDetails.title}</h3>

                            <p className="mb-2">
                                <i className="bi bi-calendar-event me-2 text-primary"></i>
                               date: {movieDetails.release_date}
                            </p>

                            <p className="mb-2">
                                <i className="bi bi-star-fill me-2 text-warning"></i>
                              vote_average:  {movieDetails.vote_average}
                            </p>

                            <p className="mb-2">
                                <i className="bi bi-graph-up me-2 text-success"></i>
                            popularity: {movieDetails.popularity}
                            </p>

                            <p className="text-muted mt-3">
                               overview: {movieDetails.overview}
                            </p>

                            <button className="btn btn-danger mt-2">
                                <i className="bi bi-play-fill me-1"></i>
                                Watch
                            </button>
                        </div>

                    </div>

                </div>
            </div>
        </>
    );
}

export default Details;
