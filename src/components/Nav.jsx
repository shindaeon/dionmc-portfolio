import { NavLink } from "react-router-dom";

function Nav() {
  return (
    <nav
      aria-label="Main navigation"
      className="position-fixed fixed-bottom p-2 my-3">
      <ul className="d-flex align-items-center justify-content-center gap-5 list-unstyled">
        <li className="text-large font-semibold">
          <NavLink className="text-light text-decoration-none" to="/about">About</NavLink>
        </li>
        <li>
          <NavLink className="text-decoration-none" to="/" end>
            <img src="/img/logo_black.svg" className="img-fluid" aria-label="DMC Logo" width={32} />
          </NavLink>
        </li>
        <li className="text-large font-semibold">
          <NavLink className="text-light text-decoration-none" to="/works">Works</NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Nav;
