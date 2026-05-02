import React, { useContext, useRef, useState } from 'react';
import { MoviesContext } from '../contexts/moviesContextProviders';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { addMovieAction } from '../redux/slices/moviesSlice';
import { Box, Card, Grid, TextField, Typography, Button } from "@mui/material";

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
    <Box sx={{display:'flex',justifyContent:"center" ,minHeight:'700px',marginTop:'50px'}} >
    {i18n.language === "ar" && (
      <Button    variant='contained' color='warning'  sx={{height:"20px"}}  onClick={() => {
          i18n.changeLanguage("en");
          myDiv.current.style.direction = "ltr";
        }}
      >
        الانجليزيه
      </Button>
    )}

    {i18n.language === "en" && (
        <Button variant='contained' color='warning'   sx={{height:"20px"}}
        onClick={() => {
            i18n.changeLanguage("ar");
            myDiv.current.style.direction = "rtl";
        }}
        >
        Arabic
      </Button>
    )}

    <Box sx={{ mt: 5, px: 2 }} ref={myDiv}>
      <Grid container justifyContent="center">
        <Grid item xs={12} md={6}>
          <Card sx={{ p: 4, boxShadow: 3 }}>
            
            <Typography variant="h6" textAlign="center" mb={3}>
              {t("Add Movie")}
            </Typography>

            <Box component="form" onSubmit={handleSubmit}>
              
              <TextField
                label={t("Title")}
                name="title"
                value={newmovie.title}
                onChange={handleChange}
                fullWidth
                required
                sx={{ mb: 2 }}
              />

              <TextField
                label={t("poster_path")}
                name="poster_path"
                value={newmovie.poster_path}
                onChange={handleChange}
                fullWidth
                required
                sx={{ mb: 2 }}
                />

              <TextField
                label={t("backdrop_path")}
                name="backdrop_path"
                value={newmovie.backdrop_path}
                onChange={handleChange}
                fullWidth
                required
                sx={{ mb: 2 }}
                />

              <TextField
                label={t("popularity")}
                name="popularity"
                value={newmovie.popularity}
                onChange={handleChange}
                fullWidth
                required
                sx={{ mb: 2 }}
                />

              <Button
                type="submit"
                variant="contained"
                fullWidth
                color='warning'
                >
                {t("Add Movie")}
              </Button>

            </Box>
          </Card>
        </Grid>
      </Grid>
    </Box>
                  </Box>
  </>
    );
}

export default AddMovie;
