import React from "react";
import Resultgrid from "../componenets/Resultgrid.jsx";
import Search from "../componenets/Search.jsx";
import Tab from "../componenets/Tab.jsx";

const Homepage = () => {
  return (
    <div>
      <Search />
      <Tab />
      <Resultgrid />
    </div>
  );
};

export default Homepage;
