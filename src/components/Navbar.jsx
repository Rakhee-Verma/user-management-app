import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-blue-700 text-white p-4 flex justify-between">
      <h2 className="text-xl font-bold">User Management App</h2>

      <div className="space-x-4">
        <Link to="/">Home</Link>
      </div>
    </nav>
  );
};

export default Navbar;
