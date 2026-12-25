import { Outlet, useNavigate } from "react-router"

export default function Navbar({ count }) {
  const navigate = useNavigate();

  return (
    <div>
      <nav className="navbar">
        <button className="navbar-button" onClick={() => navigate("/")}>Home</button>
        <button className="navbar-button" onClick={() => navigate("/store")}>Store</button>
        <button className="navbar-button cart-btn" onClick={() => navigate("/cart")}>Cart 
          <div className="count">{count}</div>
        </button>
      </nav>
      <main>
        <Outlet></Outlet>
      </main>
    </div>
  )
}