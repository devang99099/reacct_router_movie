import React from "react";
import { useNavigate } from "react-router-dom";

const NotFoundPage = () => {
  const navigate = useNavigate();
  const handleGoback = () => {
    navigate(-1);
  };
  return (
    <div className=" bg-gray-100 flex justify-center   px-4  min-h-screen  ">
      <div className="text-center w-full h-full mt-40 px-8 rounded-lg bg-white shadow-md max-w-[350px] py-15 ">
        <h1 className="text-6xl font-bold text-blue-600">404</h1>
        <h2 className="mt-4 text-2xl font-semibold text-gray-900">
          Page not found
        </h2>
        <div className="mt-5">
          {/* <Link
            to="/"
            className="mt-3 inline-block px-6 py-3 text-[18px] text-white bg-blue-600 hover:bg-blue-700 rounded-md shadow-sm transition duration-200"
          >
            Go back home
          </Link> */}
          <button
            onClick={() => handleGoback()}
            className="mt-3 inline-block px-6 py-3 text-[18px] text-white bg-blue-600 hover:bg-blue-700 rounded-md shadow-sm transition duration-200"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
