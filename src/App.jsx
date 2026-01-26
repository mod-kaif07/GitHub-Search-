import { useState } from "react";
import Headers from "./Navbar/Headers";
import Footer from "./Footer/Footer";
import Home from "./Home/Home";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import About from "./Home/About";
import Contactus from "./Home/Contactus";
import UserDashboard from "./Home/UserDashboard";
import Githubpage from "./Home/Githubpage";

function App() {
  return (
    <>
      <Headers />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contactus />} />
        <Route path="/user/:username" element={<UserDashboard />} />
        <Route path="/github/:username" element={<Githubpage/>} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
