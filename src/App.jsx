import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import LoginPage from "./LoginPage";
import NotFound from "./NotFound";
import NormalPage from "./NormalPage";

function App() {

  return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginPage/>}/>
          <Route path="*" element={<NotFound/>}/>
          <Route path="normal-page" element={<NormalPage/>} />
        </Routes>
      </BrowserRouter>
  );
}

export default App;
