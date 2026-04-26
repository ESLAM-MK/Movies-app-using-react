import React, { useContext, useEffect, useState } from 'react';
import { MoviesContext } from '../contexts/moviesContextProviders';
import axios from 'axios';
import { useLoaderData, useNavigate, useParams } from 'react-router-dom';
import Swal from 'sweetalert2';
import { useDispatch, useSelector } from 'react-redux';
import { moviesAction, updateMovieAction } from '../redux/slices/moviesSlice';
const UpdateMovie = () => {
    const [movieDetails, setMovieDetails] = useState({})
    const dispatch = useDispatch()
    // const { movies, setMovies } = useContext(MoviesContext)
    const navigate = useNavigate();
    const { id } = useParams()
    const movies = useSelector(state => state.movies.movies)
    useEffect(() => {
        const movie = movies.find((movie) => { 
            return movie.id.toString() === id })
        console.log(movie)
        if (movie) {
            setMovieDetails(movie)
        }
    }, [movies, id])
    console.log(movieDetails)
    if (!movieDetails?.id) return <h2>Loading...</h2>
    const handleSubmit = async (e) => {
        e.preventDefault()

        // const res = await axios.put(`http://localhost:3000/movies/${id}`, movieDetails)
        // setMovies(prev =>
        //     prev.map(movie => {
        //         if (movie.id === movieDetails.id) {
        //             Swal.fire({
        //                 position: "center",
        //                 icon: "success",
        //                 title: "Updated Successfully",
        //                 showConfirmButton: false,
        //                 timer: 1500
        //             });
        //             return res.data
        //         }
        dispatch(updateMovieAction(movieDetails))
            .unwrap() // to make then occurs only if success
            .then(() => {
                Swal.fire({
                    icon: "success",
                    title: "Updated Successfully",
                    timer: 1500,
                    showConfirmButton: false
                });
                navigate("/home");
            })
            .catch(() => {
                Swal.fire({
                    icon: "error",
                    title: "Update failed"
                });
            })

    }
    const handleChange = (e) => {
        console.log(e.target)
        const { name, value } = e.target
        setMovieDetails({ ...movieDetails, [name]: value }) //computed property
    }
    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <form onSubmit={handleSubmit} className="p-4 border rounded shadow-sm bg-light">

                        <h3 className="text-center mb-4">Update Movie</h3>
                        {/* <div className="mb-3">
                            <label className="form-label">ID</label>
                            <input
                                type="text"
                                name="id"
                                value={movieDetails.id}
                                onChange={handleChange}
                                className="form-control"
                                required
                            />
                        </div> */}
                        <div className="mb-3">
                            <label className="form-label">Title</label>
                            <input
                                type="text"
                                name="title"
                                value={movieDetails.title}
                                onChange={handleChange}
                                className="form-control"
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">poster_path</label>
                            <input
                                type="text"
                                name="poster_path"
                                value={movieDetails.poster_path}
                                onChange={handleChange}
                                className="form-control"
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">backdrop_path</label>
                            <input
                                type="text"
                                name="backdrop_path"
                                value={movieDetails.backdrop_path}
                                onChange={handleChange}
                                className="form-control"
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">popularity</label>
                            <input
                                type="text"
                                name="popularity"
                                value={movieDetails.popularity}
                                onChange={handleChange}
                                className="form-control"
                                required
                            />
                        </div>
                        <button type="submit" className="btn btn-success w-100">
                            Update Movie
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default UpdateMovie;
