import React, { useContext } from 'react'
import { Link, NavLink } from 'react-router-dom'
import CartContext from '../context/CartContext'
import AuthContext from '../context/AuthContext'

const Navbar = () => {
  const { totals } = useContext(CartContext)
  const { user, logout } = useContext(AuthContext)
  const count = totals?.totalItems || 0

  return (
    // Full width navbar across top with dark (black) background and readable text
    <nav className="navbar navbar-expand-md navbar-dark bg-dark fixed-top" style={{ zIndex: 1100 }}>
      <div className="container-fluid">
        {/* Heading inside navbar with logo image */}
        <Link to="/" className="navbar-brand d-flex align-items-center">
          <img src={process.env.PUBLIC_URL + '/images/Copilot_20260323_133910.png'} alt="Bikers logo" style={{ height: 36, width: 36, objectFit: 'cover', borderRadius: 6, marginRight: 8 }} />
          <span className="fw-bold fs-5">BIKERS GARAGE</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarcollapse"
          aria-controls="navbarcollapse"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarcollapse">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center">
            <li className="nav-item">
              <NavLink to="/" className="nav-link" activeClassName="active" end>
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/addproduct" className="nav-link" activeClassName="active">
                Add Product
              </NavLink>
            </li>
            {!user ? (
              <>
                <li className="nav-item">
                  <NavLink to="/signup" className="nav-link" activeClassName="active">
                    Signup
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to="/signin" className="nav-link" activeClassName="active">
                    Signin
                  </NavLink>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <span className="nav-link">Hi, {user.username || user.name || user.email}</span>
                </li>
                <li className="nav-item">
                  <button className="btn btn-sm btn-outline-light" onClick={() => logout()}>Logout</button>
                </li>
              </>
            )}
            <li className="nav-item">
              <NavLink to="/cart" className="nav-link position-relative d-flex align-items-center" activeClassName="active" aria-label={`Cart (${count} items)`}>
                <div className="navbar-cart" aria-hidden="true">
                  <span className="cart-emoji">🛒</span>
                </div>
                <span className="visually-hidden">Cart</span>
                {count > 0 && <span className="badge bg-light text-danger ms-1">{count}</span>}
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar