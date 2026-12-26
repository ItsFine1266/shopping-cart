import { useEffect } from "react";
import { getStoreData } from "./Store";
import { cartItems } from "./Store";

export default function Cart() {
  console.log(cartItems)

  const handleClick = (e) => {
    console.log(e.target)
  }

  useEffect(() => {
    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick)
  })
}