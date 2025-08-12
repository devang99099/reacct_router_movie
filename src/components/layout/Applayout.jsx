import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import { Outlet, useNavigation } from "react-router-dom";

const Applayout = () => {
  const navigation = useNavigation();

  if (navigation.state === "loading")
    return (
      <h1 className="mx-auto text-3xl text-center font-bold mt-100">
        Loading....
      </h1>
    );
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
};

export default Applayout;
