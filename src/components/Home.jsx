import bag from '../images/bag.jpg'
import purchases from '../images/purchases.jpg'
import shopping from '../images/shopping.jpg'
import { useNavigate } from 'react-router'

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <div className="welcome-section">
        <h1 className="heading">Shop now to spend more to save less</h1>
        <div className="images">
          <img src={shopping} alt="shopping" className="home-image" />
          <img src={bag} alt="bag" className="home-image" />
          <img src={purchases} alt="purchases" className="home-image" />
        </div>
      </div>
      <div className="home-info">
        <h1>About us</h1>
        <div className="reference">
          <p className='home-info-text'>We sell clothes online so you don't have to get up and head to the store yourself</p>
          <button onClick={() => navigate("/store")} className='store-reference-btn'>Click here to visit our store</button>
        </div>
      </div>
    </div>
  )
}