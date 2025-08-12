import React from "react";
import { NavLink } from "react-router-dom";
const Card = ({ curMovie }) => {
  const { Poster, Title, imdbID } = curMovie;

  return (
    <li className="w-[200px] bg-white rounded overflow-hidden shadow-md border border-gray-200">
      <div className="w-full h-[300px] overflow-hidden">
        <img
          src={Poster}
          alt={Title || imdbID}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-2 text-center">
        <h3 className="text-sm font-medium text-gray-800 truncate">{Title}</h3>
        <NavLink to={`/movie/${imdbID}`}>
          <button className="mt-2 px-3 py-1 bg-emerald-500 text-white text-sm rounded hover:bg-emerald-700 transition">
            Watch now
          </button>
        </NavLink>
      </div>
    </li>
  );
};

export default Card;
