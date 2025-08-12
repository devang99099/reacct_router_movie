import React from "react";
import { useLoaderData } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const MovieDetails = () => {
  const navigate = useNavigate();
  const handleGoback = () => {
    navigate(-1);
  };
  const movieData = useLoaderData();
  console.log(movieData);

  const { Actors, Poster, Title, Type, Year, Plot, BoxOffice, imdbID } =
    movieData;

  return (
    <ul className="list-none">
      <li className="bg-white rounded-lg shadow-md overflow-hidden p-4 max-w-80  mx-auto my-4 ">
        <div>
          <div>
            <img
              src={Poster}
              alt={Title}
              className="w-60 h-auto mx-auto rounded-md object-cover"
            />
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <h4 className="text-md font-semibold mb-2">Title: {Title}</h4>
              <p className="text-sm text-gray-700 mb-2">
                <strong>Actors:</strong> {Actors}
              </p>
              <p className="text-sm text-gray-700 mb-2">
                <strong>Plot:</strong> {Plot}
              </p>
              <p className="text-sm text-gray-600 mb-2">
                <strong>Type:</strong> {Type}
              </p>
              <p className="text-sm text-gray-600">
                <strong>Year:</strong> {Year}
              </p>
            </div>

            <button
              onClick={handleGoback}
              className="mt-4 self-center px-4 py-2 text-sm text-white bg-green-600 hover:bg-green-700 rounded-md shadow transition duration-200"
            >
              Go Back
            </button>
          </div>
        </div>
      </li>
    </ul>
  );
};

export default MovieDetails;
