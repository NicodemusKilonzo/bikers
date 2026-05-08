import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <section className="row">
      <div className="col-md-12">
        <nav className="navbar navbar-expand-md glass-navbar">
          {/* Brand link */}
          <Link to="/" className="brand">
            Skins
          </Link>

          {/* Toggler button for mobile */}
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

          {/* Navbar links and collapsible menu */}
          <div className="collapse navbar-collapse" id="navbarcollapse">
            <div className="navbar-nav ms-auto">
              {/* Using NavLink for active styling */}
              <NavLink to="/" className="nav-link" activeClassName="active" end>
                Home
              </NavLink>
              <NavLink to="/addproduct" className="nav-link" activeClassName="active">
                Add Product
              </NavLink>
              <NavLink to="/signup" className="nav-link" activeClassName="active">
                Signup
              </NavLink>
              <NavLink to="/signin" className="nav-link" activeClassName="active">
                Signin
              </NavLink>
            </div>
          </div>
        </nav>
      </div>
    </section>
  )
}

export default Navbar