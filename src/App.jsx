import React from "react";
import "./App.css";
import { Home } from "./pages/Home";
import { Route, Routes } from "react-router-dom";

import { UserDetails } from "./pages/UserDetails";
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
     <Navbar/>
      <Routes>
       
        <Route path="/" element={<Home />} />
        <Route path="/users/:id" element={<UserDetails />} />
      </Routes>
    </>
  );
}

export default App;
