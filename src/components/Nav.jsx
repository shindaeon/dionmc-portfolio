import { NavLink } from "react-router-dom";
import Logo from "./Logo";

function Nav() {
  return (
    <nav
      aria-label="Main navigation"
      className="position-fixed fixed-bottom px-2 pt-5 pb-4 nav-con">
      <ul className="d-flex align-items-center justify-content-center gap-5 list-unstyled">
        <li className="text-large font-semibold">
          <NavLink className="navlink" to="/about">About</NavLink>
        </li>
        <li>
          <NavLink className="navlink" to="/" end aria-label="Home - DMC Logo">
            <Logo size={32} />
          </NavLink>
        </li>
        <li className="text-large font-semibold">
          <NavLink className="navlink" to="/works">Works</NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Nav;
