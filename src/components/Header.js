import { Link, NavLink } from "react-router-dom";
import "./Header.css";
import { FaRegSun, FaRegMoon } from "react-icons/fa6";
import '../theme.css'; 
import { useContext } from "react";
import Data from '../context/Data';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../firebase/Config';
import { getAuth, signOut } from "firebase/auth";

export default function Header() {
  const {theme, changeTheme} = useContext(Data);
  const [user, loading, error] = useAuthState(auth);
  return (
    <header className="header comp">
      <h1><Link to="/">Web Dev Roadmap</Link></h1>
      <button className="theme" onClick={() => {
        changeTheme(theme === "light" ? "dark" : "light")
      }}>{theme === "light" ? <FaRegMoon /> : <FaRegSun />}</button>
      <ul className="flex">
        {!user && <li className="main-list">
          <NavLink className="main-link" to="/Signin">
            Sign In
          </NavLink>
        </li>}
        {!user && <li className="main-list">
          <NavLink className="main-link" to="/Signup">
            Sign Up
          </NavLink>
        </li>}
        {user && <li className="main-list">
          <NavLink className="main-link" to="/Basic">
            Basics
          </NavLink>
        </li>}
        {user && <li className="main-list">
          <NavLink className="main-link" to="/Framework">
            Frameworks
          </NavLink>
        </li>}
        {user && <li className="main-list">
          <NavLink className="main-link" to="/Tasks">
            Tasks
          </NavLink>
        </li>}
        {user && <li onClick={() => {
            const auth = getAuth();
            signOut(auth).then(() => {
              console.log("success sign out");
            }).catch((error) => {
              console.log("fail");
            });
          }} className="main-list">
          <button className="main-link signout">
            Sign out
          </button>
        </li>}
      </ul>
    </header>
  );
}