import React from "react";
import { Routes, Route } from "react-router-dom";
import Registerform from "./components/Registerform";
import LoginForm from "./components/LoginForm";
import Welcome from "./components/Welcome";

function App() {
  return (
    <>
      <Routes>
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/register" element={<Registerform />} />
        <Route path="/" element={<Registerform />} />
        <Route path="/login" element={<LoginForm />} />
      </Routes>
    </>
  );
}

export default App;
