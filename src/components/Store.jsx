import { useEffect, useState } from "react";

export default function Store() {
  const [storeData, setStoreData] = useState();

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(response => response.json())
      .then(data => setStoreData(data))
  }, []);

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
                <input type="number" id="num-of-items" />
                <button className="add-item-btn">Add to basket</button>
              </div>
            </div>
          )
        })}
      </div>
    )
  )
}