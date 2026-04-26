import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { loginOutAction } from '../redux/slices/usersSlice';
import { Button } from '@mui/material';

const Navbar = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const currentUser = useSelector(state => state.users.currentUser);
    const counter = currentUser?.fav?.length || 0;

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
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow sticky-top">
            <div className="container">

                <Link className="navbar-brand fw-bold fs-4 text-success" to="/home">
                    EMK Movies
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav me-auto">
                        <li className="nav-item">
                            <Link className="nav-link" to="/home">Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/movie/add">Add Movie</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link d-flex align-items-center gap-1" to="/movies/favourite">
                                Favourite
                                <span className="badge bg-success">{counter}</span>
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/profile">Profile</Link>
                        </li>

                    </ul>

                    <div className="d-flex align-items-center gap-3">

                        <span className="text-light">
                            Hello, <strong className="text-success">{currentUser?.name}</strong>
                        </span>

                        <Button
                            variant="contained"
                            color="inherit"
                            size="small"
                            onClick={handleLogout}
                        >
                            Logout
                        </Button>

                    </div>

                </div>
            </div>
        </nav>
    );
};

export default Navbar;