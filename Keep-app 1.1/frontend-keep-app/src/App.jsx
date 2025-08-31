import React from "react";
import Login from "./pages/login";
import Home from "./pages/home";
import Notes from "./pages/notes";
import { Register } from "./pages/Register";
import { Routes,Route } from "react-router-dom";

function App(){
  return(
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/login" element={<Login />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/register" element={<Register />} />
      </Routes>
  )
}

export default App;