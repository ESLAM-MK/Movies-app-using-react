import { Suspense, useState } from 'react'
import axios from 'axios'
import { lazy } from 'react';
import './App.css'
import { BrowserRouter, Routes, Route, createBrowserRouter, RouterProvider } from "react-router-dom";
const Home = lazy(() => import("./pages/Home"));
import Layout from './pages/layout'
const About = lazy(()=>import("./pages/about"))
// import About from './components/about'
// const Navbar=lazy(()=>import("./components/navbar")) 
// import Home from './pages/Home'
const Contactus =lazy(()=>import("./pages/contactus"))
const Details =lazy(()=>import("./pages/Details")) 
const NotFound=lazy(()=>import("./pages/notFound")) 
import MoviesContextProviders from './contexts/moviesContextProviders';
import AddMovie from './pages/addMovie';
import UpdateMovie from './pages/update';
import Register from './components/register';
import { Provider } from 'react-redux';
import store from './redux/store';
import Favourate from './pages/favourate';
import Login from './components/login';
import Profile from './pages/profile';
function App() {
  const [count, setCount] = useState(0)
  const loadMoviesData=async()=>{
  let movies=await axios.get('http://localhost:3000/movies')
  return movies.data
  }
     const router = createBrowserRouter([
        {path:"/",element:<Register></Register>},
        {path:"/login",element:<Login></Login>},

        {
            path: "/", element: <Layout></Layout>
            , children: [
                //  { index: true, element: <Home /> },
                { path: "/home", element: <Home /> },
                { path: "/about", element: <About /> },
                { path: "/Contactus", element: < Contactus/>  },
                { path: "/movie/add", element: <AddMovie /> },
              //  { path: "/movies/update/:id", element: <UpdateMovie /> ,loader:loadMoviesData },
               { path: "/movies/update/:id", element: <UpdateMovie />  },
                 { path: "/movies/favourite", element: <Favourate />  },
               { path: "/profile", element: <Profile />  },

                {path:"/movies/:id",element: <Details/>}
            ]
            , errorElement: <NotFound></NotFound>
        },
        { path: "*", element: <NotFound></NotFound> }
    ])
    return (

        <>
        <Provider store={store}>
            <Suspense fallback={<div>Loading...</div>}>
                <MoviesContextProviders>
                    <RouterProvider router={router}></RouterProvider>
                </MoviesContextProviders>
            </Suspense>
            </Provider>
         </>
  // return (
  //   <>
  //   <BrowserRouter>
  //     <Navbar></Navbar>
  //     <Routes>
  //       <Route path="/" element={<Home />} />
  //       <Route path="/Contactus" element={<Contactus />} />
  //        <Route path="/About" element={<About />} />
  //       <Route path="/Movies/:id" element={<Details/>} />
  //         <Route path="*" element={<NotFound/>} />

  //     </Routes>
  //   </BrowserRouter>
    // </> */}
  )
}

export default App
