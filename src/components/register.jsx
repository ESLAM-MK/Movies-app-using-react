import { Box, Checkbox, FormControl, FormControlLabel, FormGroup, FormLabel, MenuItem, Radio, RadioGroup, Stack, TextField, Typography, Grid } from '@mui/material';
import { red } from '@mui/material/colors';
import { Button } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addUserAction, usersAction } from '../redux/slices/usersSlice';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
import bcrypt from "bcryptjs";
const Register = () => {
  const dispatch = useDispatch()
  const navigate =useNavigate()
  // const [genres, setGenres] = useState([])
  // const [gender, setGender] = useState("")
  // const [country, setCountry] = useState("")
  const [touched, setTouched] = useState({
  name: false,
  email: false,
  password: false,
  country: false,
  gender: false,
  genres: false,
});
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    genres: [],
    gender: "",
    country: "",
    loggedIn:false,
    fav:[]
  })
  useEffect(() => {
    dispatch(usersAction())
  }, [dispatch])
  const users = useSelector(state => state.users.users || [])
  const handleChangeOfGenre = (event) => {
    const value = event.target.value
    setUser(prev => {
      const exists = prev.genres.includes(value)

      return {
        ...prev,
        genres: exists
          ? prev.genres.filter(g => g !== value)
          : [...prev.genres, value]
      }
    })
     setTouched(prev => ({
    ...prev,
    genres: true
  }));
  }

  const handleChangeOfGender = (event, x) => {
    // setGender(x)
    setUser({ ...user, gender: x })

  }
  const handelInputs = (event) => {
    // console.log(event.target)
    const { name, value } = event.target
    setUser({ ...user, [name]: value })
  }
  const handleCountry = (event, x) => {
    // setCountry(event.target.value)
    
    setUser({ ...user, country: event.target.value })
  }
  const handleRegister = async() => {
    console.log(user)
 if (
    user.name.length < 3 ||
    !(/^[^\s@]+@[^\s@]+\.[^\s@]+$/).test(user.email) ||
    user.password.length < 8 ||
    user.country === "" ||
    user.gender === "" ||
    user.genres.length === 0
  ) {
    Swal.fire({
      icon: "error",
      title: "Please fill all fields correctly"
    });
    return;
  }
    const isExist = users.find(u => {
      return u.email === user.email
    })
    if (!isExist) {
          const hashedPassword = await bcrypt.hash(user.password, 10);
      dispatch(addUserAction({...user,password:hashedPassword})).unwrap().then(() => {
        Swal.fire({
          position: "center",
          icon: "success",
          title: "registered successfully",
          showConfirmButton: false,
          timer: 1500
        });
        setUser({
          name: "",
          email: "",
          password: "",
          genres: [],
          country: '',
          gender: '',
          loggedIn:false,
          fav:[]
        })

        navigate('/login')
      }).catch((err) => {
        console.log(err);
      })
    } else {
      Swal.fire({
        position: "center",
        icon: "error",
        title: "user already exists ",
        showConfirmButton: false,
        timer: 1500
      });
    }

  }
  return (

    <>
      {/* {console.log(genres)} */}
      {/* {console.log(gender)}
  {console.log(user)}
  {console.log(country)} */}
   <Box sx={{ height: "120vh", backgroundImage: "url(images/camp1.jpg)", backgroundSize: "cover", backgroundPosition: "center", position: "relative", color: "white", }} >
         <Box sx={{ position: "absolute", inset: 0, background: "rgba(0, 0, 0, 0.5)",marginTop:'80px'}} >
      <Stack sx={{ maxWidth: { xs: "95%", sm: "85%", md: "700px" },backgroundColor:'rgba(231, 205, 205, 0.43)', margin: "auto", mt: { xs: 2, sm: 4, md: 5 }, p: { xs: 2, sm: 3 }, border: "1px solid #ddd", borderRadius: 3 }}>
        <Typography variant="h4" component="h1" sx={{ color: "orange", textAlign: "center", fontSize: { xs: "24px", sm: "32px", md: "40px" , marginBottom:"50px" ,fontWeight:'bold'} }}>Register</Typography>
        <Stack spacing={2} direction="column">
          <Grid container spacing={2} size={12}>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField name="name" label="Name" fullWidth onChange={handelInputs} onBlur={()=>setTouched({...touched,name:true})} required/>
              { touched.name&&user.name.length<3&&     <Typography  component="body2" sx={{ color: "red", textAlign: "center" }}>invalid name </Typography>}
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField name="email" label="Email" fullWidth onChange={handelInputs} onBlur={()=>setTouched({...touched,email:true})}required/>
               { touched.email&&!(/^[^\s@]+@[^\s@]+\.[^\s@]+$/).test(user.email)&&   <Typography  component="body2" sx={{ color: "red", textAlign: "center" }}>invalid email </Typography>
}
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField name="password" label="Password" type="password" fullWidth onChange={handelInputs} onBlur={()=>setTouched({...touched,password:true})} required />
              { touched.password&&user.password.length<8 && <Typography  component="body2" sx={{ color: "red", textAlign: "center" }}>invalid password format</Typography>
}
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField select label="Country" fullWidth value={user.country} onChange={handleCountry} onBlur={()=>setTouched({...touched,country:true})} required>
                <MenuItem value="Egypt">Egypt</MenuItem>
                <MenuItem value="Paris">Paris</MenuItem>
                <MenuItem value="London">London</MenuItem>
              </TextField>
                { touched.country&&user.country===''  &&  <Typography  component="body2" sx={{ color: "red", textAlign: "center" }}>invalid country </Typography>
}
            </Grid>
          </Grid>
        </Stack>
        <Stack sx={{ mt: { xs: 2, sm: 3 }, border: "2px solid", borderRadius: "8px", p: { xs: 2, sm: 3 } }} spacing={2}>
          <FormControl>
            <FormLabel>choose your gender</FormLabel>
            <RadioGroup row onChange={handleChangeOfGender} value={user.gender} sx={{ flexDirection: { xs: "column", sm: "row" } }} required>
              <FormControlLabel control={<Radio />} label="Male" value="Male" />
              <FormControlLabel control={<Radio />} label="Female" value="Female" />
            </RadioGroup>
             { touched.gender && user.gender==='' &&  <Typography  component="body2" sx={{ color: "red", textAlign: "center" }}>invalid gender </Typography>
}
          </FormControl>
          <FormControl>
            <FormLabel>favourate genre</FormLabel>
            <FormGroup row sx={{ flexDirection: { xs: "column", sm: "row" } }}  required>
              <FormControlLabel control={<Checkbox onChange={handleChangeOfGenre} value="Romantic" />} label="Romantic" />
              <FormControlLabel control={<Checkbox onChange={handleChangeOfGenre} value="War" />} label="War" />
              <FormControlLabel control={<Checkbox onChange={handleChangeOfGenre} value="Horror" />} label="Horror" />
              <FormControlLabel control={<Checkbox onChange={handleChangeOfGenre} value="cultural" />} label="cultural" />
              <FormControlLabel control={<Checkbox onChange={handleChangeOfGenre} value="Comedy" />} label="Comedy" />
            </FormGroup>
          </FormControl>
           {touched.genres&& user.genres.length===0  &&   (<Typography  component="body2" sx={{ color: "red", textAlign: "center" }}>choose at least one genre </Typography>
        )}
                </Stack>
        <Button variant="contained" color='warning' fullWidth sx={{ mt: { xs: 2, sm: 3 } }} onClick={handleRegister}>Register</Button>
        <Typography variant="body1" component="p" sx={{ textAlign: "center", mt: 2 }}>
          have account? <Button variant="text" color='warning' onClick={()=>navigate('/login')}>Login</Button>
        </Typography>
      </Stack>
      </Box>
      </Box>
    </>
  );
}

export default Register;
