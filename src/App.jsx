import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Anime from "./pages/NewAnime";
import About from "./pages/About";
import Navbar from "./components/Navbar";
import '/anime.css'
import AnimeDetails from "./pages/AnimeDetails";


function App() {
  return (
    <>
     <Navbar/>
        <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/about" element={<About/>}/>
            <Route path="/anime" element={<Anime/>}/>
            { <Route path="/anime/:slug" element={<AnimeDetails/>}/> }
        </Routes>

    </>
  );
}

export default App;
 