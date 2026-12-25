import { BrowserRouter, Routes, Route } from "react-router";
import Navbar from "./Navbar";
import Home from "./Home.jsx"
import Store from "./Store.jsx";
import Cart from "./Cart.jsx";
import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navbar count={count}/>}>
          <Route index element={<Home />}></Route>
          <Route path="store" element={<Store />}></Route>
          <Route path="cart" element={<Cart />}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}