import { BrowserRouter, Routes, Route, data } from "react-router-dom";
import "./App.css";
import NavScrollExample from "./component/Navbar";
import Section from "./component/Section";
import Cart from "./Pages/View-detail";
import { useState } from "react";
import View from "./Pages/View-detail";
import Addtocart from "./Pages/Addtocart";
import 'bootstrap/dist/css/bootstrap.min.css';


function App() {
  const [search, setSearch] = useState("");
  const [category,setcategory] = useState("")


  return (
    <BrowserRouter>
      <NavScrollExample search={search} setSearch={setSearch} category={category} setcategory={setcategory} />

      <Routes>
        <Route path="/" element={<Section search={search} category={category} setcategory={setcategory}  />} />
        <Route path="/View-details/:id" element={<View />} />
         <Route path="/view-cart" element={<Addtocart />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;