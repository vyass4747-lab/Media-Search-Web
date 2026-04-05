// import React from "react";
// import { Link } from "react-router-dom";
// const Navbar = () => {
//   return (
//     <div className="">
//       <h2>Media Search</h2>
//       <div>
//         <Link to="/">Search</Link>
//         <Link to="/collection">collection</Link>
//       </div>
//     </div>
//   );
// };

// export default Navbar;

import React from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  return (
    <nav
      className="flex justify-between items-center px-8 py-4 
    bg-white/5 backdrop-blur-lg border-b border-white/10"
    >
      {/* Logo */}
      <h2 className="text-xl font-semibold text-white tracking-wide">
        Media Search
      </h2>

      {/* Links */}
      <div className="flex gap-6">
        <Link
          to="/"
          className={`transition-all duration-300 ${
            location.pathname === "/"
              ? "text-white border-b-2 border-purple-400 pb-1"
              : "text-white/70 hover:text-white"
          }`}
        >
          Search
        </Link>

        <Link
          to="/collection"
          className={`transition-all duration-300 ${
            location.pathname === "/collection"
              ? "text-white border-b-2 border-purple-400 pb-1"
              : "text-white/70 hover:text-white"
          }`}
        >
          Collection
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
