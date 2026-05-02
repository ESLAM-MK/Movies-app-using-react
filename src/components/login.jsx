import { Box, Checkbox, FormControl, FormControlLabel, FormGroup, FormLabel, MenuItem, Radio, RadioGroup, Stack, TextField, Typography, Grid } from '@mui/material';
import { red } from '@mui/material/colors';
import { Button } from '@mui/material';
import React, { use, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addUserAction, loginAction, usersAction } from '../redux/slices/usersSlice';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
const Login = () => {
  const dispatch = useDispatch()
  const navigate =useNavigate()
  const [user, setUser] = useState({
    email: "",
    password: "",
})
  useEffect(() => {
    dispatch(usersAction())
  }, [dispatch])
  const users = useSelector(state => state.users.users || [])
  const handelInputs = (event) => {
    // console.log(event.target)
    const { name, value } = event.target
    setUser({ ...user, [name]: value })
  }
  const handleLogin = () => {
    if(user.email!==""&&user.password!==''){
      
      dispatch(loginAction(user))
        .unwrap()
        .then((res) => {
          Swal.fire({
            icon: "success",
            title: "Logged in successfully"
          });
    
          navigate("/home");
        })
        .catch((err) => {
          Swal.fire({
            icon: "error",
            title: "invalid email or password"
          });
        });
    }else{
       Swal.fire({
            icon: "error",
            title: "please fill all fields"
          });
    }
};
  return (

    <>
      {/* {console.log(genres)} */}
      {/* {console.log(gender)}
  {console.log(user)}
  {console.log(country)} */}
   <Box sx={{ height: "100vh", backgroundImage: "url(images/camp1.jpg)", backgroundSize: "cover", backgroundPosition: "center", position: "relative", color: "white", }} >
       <Box sx={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)",marginTop:'100px'}} >
      <Stack sx={{ maxWidth: { xs: "95%", sm: "85%", md: "700px" },backgroundColor:'rgba(231, 205, 205, 0.43)', margin: "auto", mt: { xs: 2, sm: 4, md: 5 }, p: { xs: 2, sm: 3 }, border: "1px solid #ddd", borderRadius: 3 }}>
        <Typography variant="h4" component="h1" sx={{ color: "orange", textAlign: "center", fontSize: { xs: "24px", sm: "32px", md: "40px" }, marginBottom:"50px" ,fontWeight:'bold'}}>Login</Typography>
        <Stack spacing={2} direction="column">
          <Grid container spacing={2} size={12}>
            <Grid size={{ xs: 12, md: 12 }}>
              <TextField name="email" label="Email" fullWidth onChange={handelInputs}  required/>
            </Grid>
            <Grid size={{ xs: 12, md: 12 }}>
              <TextField name="password" label="Password" type="password" fullWidth onChange={handelInputs} required />
            </Grid>
            
          </Grid>
        </Stack>
        <Button variant="contained" color='warning' fullWidth sx={{ mt: { xs: 2, sm: 3 } }} onClick={handleLogin}>Login</Button>
        <Typography variant="body1" component="p" sx={{ textAlign: "center", mt: 2 }}>
         don't have account? <Button variant="text" color='warning' onClick={()=>navigate('/')}>Register</Button>
        </Typography>
      </Stack>
      </Box>
      </Box>
    </>
  );
}

export default Login;
