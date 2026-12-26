import { useEffect, useState } from "react";

export let cartItems = []

export function getStoreData() {
  const [storeData, setStoreData] = useState();

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(response => response.json())
      .then(data => setStoreData(data))
  }, []);

  return storeData;
}

export default function Store() {
  const storeData = getStoreData();
  const [cart, setCartItem] = useState([]);

  const addItemToCart = (id) => {
    setCartItem([...cart, storeData.filter(item => item.id === id)])
  }

  cartItems = [...cart];

  return (
    storeData && (
      <div className="store-items">
        {storeData.map(item => {
          return (
            <div className="store-item" key={item.id}>
              <img src={item.image} alt="image-item" className="shop-item-image" />
              <h4 className="shop-item-name">{item.title}</h4>
              <p className="shop-item-price">£{item.price}</p>
              <div className="inputs">
                <input type="number" className="num-of-items" id={item.id} value={0} onChange={() => updateCount()} />
                <button className="add-item-btn" onClick={() => addItemToCart(item.id)}>Add to basket</button>
              </div>
            </div>
          )
        })}
      </div>
    )
  )
}