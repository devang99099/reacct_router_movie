import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact, { contactData } from "./Pages/Contact";
import Applayout from "./components/layout/Applayout";
import NotFoundPage from "./Pages/NotFoundPage";
import Movie from "./Pages/Movie";
import { getMoviesData } from "./API/GetApiDtat";
import MovieDetails from "./components/UI/MovieDetails";
import { getMoviesDetails } from "./API/GetMovieDtails";
import SignIn, { signInDeatil } from "./Pages/SignIn";
import SignUp, { signupDeatil } from "./Pages/SignUp";

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Applayout />,
      errorElement: <NotFoundPage />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "/about",
          element: <About />,
        },
        {
          path: "/movie",
          element: <Movie />,
          loader: getMoviesData,
        },
        {
          path: "/movie/:movieId",
          element: <MovieDetails />,
          loader: getMoviesDetails,
        },
        {
          path: "/contact",
          element: <Contact />,
          action: contactData,
        },
        {
          path: "/signin",
          element: <SignIn />,
          action: signInDeatil,
        },
        {
          path: "/signup",
          element: <SignUp />,
          action: signupDeatil,
        },
        // {
        //   path: "/*",
        //   element: <ErrorPage />,
        // },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};

export default App;
