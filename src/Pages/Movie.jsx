import React from "react";
import { useLoaderData } from "react-router-dom";
import Card from "../components/UI/Card";

const Movie = () => {
  const MoviesData = useLoaderData();
  // console.log(MoviesData);

  return (
    <>
      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 justify-items-center p-6">
        {MoviesData.Search.map((curMovie) => {
          return <Card key={curMovie.imdbID} curMovie={curMovie} />;
        })}
      </ul>
    </>
  );
};

export default Movie;
