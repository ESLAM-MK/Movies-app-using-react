// import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import AdbIcon from '@mui/icons-material/Adb';
import HomeIcon from '@mui/icons-material/Home';
import { Link } from 'react-router-dom';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {  useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { loginOutAction } from '../redux/slices/usersSlice';
import { Chip, Drawer } from '@mui/material';
import { useState } from 'react';
import Profile from '../pages/profile';
const pages = ['Home', 'Add Movie', 'Favourite','about','contactus'];
const settings = ['Profile','Logout'];

function Nav() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const currentUser = useSelector(state => state.users.currentUser);
    const counter = currentUser?.fav?.length || 0;
    const [status,setStatus] =useState(false)
    const handleLogout = () => {
        Swal.fire({
            title: "Are you sure?",
            text: "You will be logged out",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Logout"
        }).then((result) => {
            if (result.isConfirmed) {
                dispatch(loginOutAction())
                    .unwrap()
                    .then(() => {
                        Swal.fire("Logged out!", "", "success");
                        navigate("/login");
                    })
                    .catch(() => {
                        Swal.fire("Error!", "", "error");
                    });
            }
        });
    }
    const [anchorElNav, setAnchorElNav] = React.useState(null);
    const [anchorElUser, setAnchorElUser] = React.useState(null);

    const handleOpenNavMenu = (event) => {
        setAnchorElNav(event.currentTarget);
    };
    const handleOpenUserMenu = (event) => {
        setAnchorElUser(event.currentTarget);
    };

    const handleCloseNavMenu = () => {
        setAnchorElNav(null);
    };

    const handleCloseUserMenu = () => {
        setAnchorElUser(null);
    };
    const handel =(value)=>{
        if(value==="Logout"){
            handleLogout()
        }else if(value=="Profile"){
            // navigate('/profile')
            setStatus(true)

        }
    }
    const handelPages =(page)=>{
                setAnchorElUser(null);

        if(page==="Home"){
            navigate('/home')
        }else if(page==="Add Movie"){
            navigate('/movie/add')
        }else if(page==="Favourite"){
            navigate('/movies/favourite')
        }else if(page==='about'){
              navigate('/about')
        }else if(page ==='contactus'){
              navigate('/contactus')
        }
    }
    return (
         <>
        <AppBar position="sticky" color='warning'>
            <Container maxWidth="xl">
                <Toolbar disableGutters>
                    <Link to="/home" style={{ textDecoration: 'none' }}>

                        <Typography
                            variant="h6"
                            noWrap
                            component="a"
                            href="#app-bar-with-responsive-menu"
                            sx={{
                                // mr: 2,
                                display: { xs: 'none', md: 'flex' },
                                // fontFamily: 'monospace',
                                fontWeight: "bold",
                                // letterSpacing: '.3rem',
                            color: 'black',
                                textDecoration: 'none',
                            }}
                        >
                            EMK Movies
                            <HomeIcon  sx={{  color: 'red',marginTop: "5px", marginLeft: '5px', marginRight: "5px" }} />
                        </Typography>
                    </Link>
                    <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
                        <IconButton
                            size="large"
                            aria-label="account of current user"
                            aria-controls="menu-appbar"
                            aria-haspopup="true"
                            onClick={handleOpenNavMenu}
                            color="inherit"
                        >
                            <MenuIcon />
                        </IconButton>
                        <Menu
                            id="menu-appbar"
                            anchorEl={anchorElNav}
                            anchorOrigin={{
                                vertical: 'bottom',
                                horizontal: 'left',
                            }}
                            keepMounted
                            transformOrigin={{
                                vertical: 'top',
                                horizontal: 'left',
                            }}
                            open={Boolean(anchorElNav)}
                            onClose={handleCloseNavMenu}
                            sx={{ display: { xs: 'block', md: 'none' } }}
                        >
                            {pages.map((page) => (
                                <MenuItem key={page} onClick={handleCloseNavMenu} onClick={()=>handelPages(page)} >
                                    <Typography sx={{ textAlign: 'center' }} component="h2" color='warning'>{page}
                                    </Typography>
                                     {(page==='Favourite')  && <Typography  sx={{ color: 'black',}}>( <Typography component='body2' sx={{color:'orange'}}>{counter}</Typography>  )</Typography>}
                                </MenuItem>
                            ))}
                        </Menu>
                    </Box>
                    <Typography
                        variant="h5"
                        noWrap
                        component="h1"
                        href="#app-bar-with-responsive-menu"
                        sx={{
                            mr: 2,
                            display: { xs: 'flex', md: 'none' },
                            flexGrow: 1,
                            fontFamily: 'monospace',
                            fontWeight: "bold",
                            letterSpacing: '.3rem',
                            color: 'black',
                            textDecoration: 'none',
                        }}
                    >
                        EMK Movies
                        <HomeIcon color="success" sx={{ marginTop: "5px", marginLeft: '5px', marginRight: "5px", color: 'red'}}  />
                    </Typography>
                    <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
                        {pages.map((page) => (
                            <>
                            <Button onClick={()=>handelPages(page)}
                                key={page}
                                // onClick={handleCloseNavMenu}
                                sx={{ my: 2, color: 'white', display: 'block' }}
                            >
                                {page}                                      
                            </Button> 
                        {(page==='Favourite')  && <Typography  sx={{marginTop:"22px", color: '',}}>( {counter} )</Typography>}
                       </> ))}

                    </Box>
                    
                    <Box sx={{ flexGrow: 0 }}>
                        <Tooltip title="Open settings">
                            <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                                {/* <Avatar alt="Remy Sharp" src="/static/images/avatar/2.jpg" /> */}
                                <Chip avatar={<Avatar>{currentUser?.name.charAt(0)}</Avatar>} label={currentUser?.name}  sx={{backgroundColor:"white"}}/>
                            </IconButton>
                        </Tooltip>
                        <Menu
                            sx={{ mt: '45px' }}
                            id="menu-appbar"
                            anchorEl={anchorElUser}
                            anchorOrigin={{
                                vertical: 'top',
                                horizontal: 'right',
                            }}
                            keepMounted
                            transformOrigin={{
                                vertical: 'top',
                                horizontal: 'right',
                            }}
                            open={Boolean(anchorElUser)}
                            onClose={handleCloseUserMenu}
                        >
                            {settings.map((setting) => (
                                <MenuItem key={setting} onClick={handleCloseUserMenu}>
                                    <Typography sx={{ textAlign: 'center' }} onClick={() => handel(setting)}>{setting}</Typography>
                                </MenuItem>
                            ))}
                        </Menu>
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
       
        <Drawer anchor="right" open={status} onClose={() => setStatus(false)}>
        <Box sx={{ width: {sx:200,md:450} }}>
        <Profile></Profile>
        </Box>
      </Drawer>
        </>
    );
}
export default Nav;