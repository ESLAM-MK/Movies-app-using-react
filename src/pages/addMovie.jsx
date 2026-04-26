import React, { useContext, useRef, useState } from 'react';
import { MoviesContext } from '../contexts/moviesContextProviders';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { useTranslation } from 'react-i18next';
import { Button } from 'bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { addMovieAction } from '../redux/slices/moviesSlice';
const AddMovie = () => {
      const myDiv = useRef(null);
    const {t,i18n}=useTranslation()
    const dispatch =useDispatch()
    const [newmovie, setnewMovie] = useState({
        // id,title, popularty, vote_average, poster_path
        "adult": false,
        "backdrop_path": "",
        "genre_ids": [
            10751,
            35,
            12,
            14,
            16
        ],
        // "id": " ",
        "original_language": "en",
        "original_title": "The Super Mario Galaxy Movie",
        "overview": "Having thwarted Bowser's previous plot to marry Princess Peach, Mario and Luigi now face a fresh threat in Bowser Jr., who is determined to liberate his father from captivity and restore the family legacy. Alongside companions new and old, the brothers travel across the stars to stop the young heir's crusade.",
        "popularity": "",
        "poster_path": "",
        "release_date": "2026-04-01",
        "title": "",
        "video": false,
        "vote_average": 6.756,
        "vote_count": 537
    })
    const navigate = useNavigate();
    // const { moives, setMovies } = useContext(MoviesContext)
    const movie =useSelector(state=>state.movies.movies)
    const handleSubmit = async (e) => {
        e.preventDefault()
            dispatch(addMovieAction(newmovie))
            .unwrap().then(()=>{
                Swal.fire({
                    position: "center",
                    icon: "success",
                    title: "Added Successfully",
                    showConfirmButton: false,
                    timer: 1500
                });
                navigate('/home')
    
                setnewMovie({
                    "adult": false,
                    "backdrop_path": "",
                    "genre_ids": [
                        10751,
                        35,
                        12,
                        14,
                        16
                    ],
                    // "id": " ",
                    "original_language": "en",
                    "original_title": "The Super Mario Galaxy Movie",
                    "overview": "Having thwarted Bowser's previous plot to marry Princess Peach, Mario and Luigi now face a fresh threat in Bowser Jr., who is determined to liberate his father from captivity and restore the family legacy. Alongside companions new and old, the brothers travel across the stars to stop the young heir's crusade.",
                    "popularity": "",
                    "poster_path": "",
                    "release_date": "2026-04-01",
                    "title": "",
                    "video": false,
                    "vote_average": 6.756,
                    "vote_count": 537
                })
            }).catch((error)=>{
                throw new Error(error.message)
            })
            // const res = await axios.post('http://localhost:3000/movies', newmovie)
            // setMovies(perv => [...perv, res.data])
    }
    const handleChange = (e) => {
        console.log(e.target)
        const { name, value } = e.target
        setnewMovie({ ...newmovie, [name]: value }) //computed property
    }
    return (
        <>
            {i18n.language==="ar"&& <button onClick={()=>{i18n.changeLanguage("en")
          myDiv.current.style.direction="ltr"}} >الانجليزيه</button>}
           {i18n.language==="en"&& <button onClick={()=>{i18n.changeLanguage("ar")
            myDiv.current.style.direction="rtl"
           }} >Arabic</button>}
        <div className="container mt-5" ref={myDiv} >

            <div className="row justify-content-center">
                <div className="col-md-6">
                    <form onSubmit={handleSubmit} className="p-4 border rounded shadow-sm bg-light">

                        <h3 className="text-center mb-4">{t("Add Movie")} </h3>
                        {/* <div className="mb-3">
                            <label className="form-label">ID</label>
                            <input
                                type="text"
                                name="id"
                                value={newmovie.id}
                                onChange={handleChange}
                                className="form-control"
                                required
                            />
                        </div> */}
                        <div className="mb-3">
                            <label className="form-label">{t("Title")}</label>
                            <input
                                type="text"
                                name="title"
                                value={newmovie.title}
                                onChange={handleChange}
                                className="form-control"
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label"> {t("poster_path")}</label>
                            <input
                                type="text"
                                name="poster_path"
                                value={newmovie.poster_path}
                                onChange={handleChange}
                                className="form-control"
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">{t("backdrop_path") }</label>
                            <input
                                type="text"
                                name="backdrop_path"
                                value={newmovie.backdrop_path}
                                onChange={handleChange}
                                className="form-control"
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">{t("popularity")}</label>
                            <input
                                type="text"
                                name="popularity"
                                value={newmovie.popularity}
                                onChange={handleChange}
                                className="form-control"
                                required
                            />
                        </div>

                        <button type="submit" className="btn btn-primary w-100">
                            {t("Add Movie")}
                        </button>
                    </form>
                </div>
            </div>
        </div>
        </>
    );
}

export default AddMovie;
