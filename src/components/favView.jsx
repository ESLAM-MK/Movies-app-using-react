
import React, { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { toggleFavourate } from '../redux/slices/usersSlice';
import { Box, Button, Card, CardActionArea, CardActions, CardContent, CardMedia, Typography } from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import IconButton from '@mui/material/IconButton';
import FavoriteIcon from '@mui/icons-material/Favorite';
import DeleteIcon from '@mui/icons-material/Delete';
import InfoIcon from '@mui/icons-material/Info';
const FavView = ({ id, title, popularty, vote_average, poster_path  }) => {
    const heart =useRef()
    const dispatch =useDispatch()
    const currentUser = useSelector(state => state.users.currentUser)
    const movie =currentUser?.fav?.find(f=>f.id ===id)
    console.log(movie)
    const handelFav=()=>{
        if(currentUser){
            dispatch(toggleFavourate({
             id, title, popularty, vote_average, poster_path
            }))
        }
    }
    return (

       <Card sx={{width: 280 ,borderRadius:'20px' ,position:'relative' , color: "#1e0e02",
               overflow: "hidden",
               transition: "0.3s",
               "&:hover": {
                 transform: "translateY(-5px)",
                 boxShadow: "0 10px 30px rgba(235, 213, 197, 0.25)",
               },backgroundColor:'#f8ab74'}}>
             <CardActionArea>
              <IconButton  onClick={handelFav} sx={{position:'absolute' ,top:10,right:5 ,backgroundColor: "rgba(188, 170, 170, 0.6)",}}>
               {movie ?
               < FavoriteIcon color='warning'></FavoriteIcon> 
               :< FavoriteBorderIcon color='warning'></FavoriteBorderIcon> 
           } 
           </IconButton>
               <CardMedia
                 component="img"
                 height="360"
                 image={`https://image.tmdb.org/t/p/w500/${poster_path}`}
                 alt="poster"
               />
               <CardContent>
                 <Typography gutterBottom variant="p" component="div" sx={{fontWeight:'bold'}}>
                   {title}
                 </Typography>
                 <Typography variant="body2" sx={{ color: 'text.secondary'  }}>
                  popularity:{popularty}
                 </Typography>
                 <Typography variant="body2" sx={{ color: "#fff" }}>
                  Vote:{vote_average}
                 </Typography>
               </CardContent>
             </CardActionArea>
             {/* <CardActions> */}
              {/* <Box sx={{ display: "flex", gap: 1, width: "100%" }}>
                 <Button
                   component={Link}
                   to={`/movies/update/${id}`}
                   variant="outlined"
                   startIcon={<UpdateIcon />}
                   size="small"
                   fullWidth
                   sx={{
        borderColor: "#ff6b00",
                       backgroundColor: "#ff6b00",              color: "white",
                     "&:hover": {
                       // borderColor: "#ff6b00",
                       backgroundColor: "white",
                       color:'#ff6b00'
                     },
                   }}
                 >
                   Update
                 </Button>
       
                 <Button
                   to={`/movies/${id}`}
                   variant="outlined"
                   component={Link}
                   startIcon={<InfoIcon />}
                   size="small"
                   fullWidth
                   sx={{
                     
                     backgroundColor:'white',
                       borderColor: "#fff",
                       color: "black",
                     "&:hover": {
                    borderColor: "#6e4343",
                                  backgroundColor:'#6e4343',
       
                     color: "white",
                     },
                   }}
                 >
                   Details
                 </Button>
       
                 <Button
                   onClick={handleDelete}
                   variant="contained"
                   startIcon={<DeleteIcon />}
                   size="small"
                   fullWidth
                   sx={{
                       backgroundColor: "#ff3b3b",
                     
                     "&:hover": {
                     backgroundColor: "#222"
                     },
                   }}
                 >
                   Delete
                 </Button>
               </Box> */}
             {/* </CardActions> */}
           </Card>
    );
}

export default FavView;
