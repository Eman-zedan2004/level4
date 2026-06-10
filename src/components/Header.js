import { Link, NavLink } from "react-router-dom";
// @ts-ignore
import "./Header.css";
import { FaRegSun, FaRegMoon } from "react-icons/fa6";
// @ts-ignore
import "../theme.css";
import { useContext } from "react";
import Data from "../context/Data";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase/Config";
import { getAuth, signOut } from "firebase/auth";
import { useTranslation } from 'react-i18next';

export default function Header() {
  const { t, i18n } = useTranslation();
  const { theme, changeTheme } = useContext(Data);
  const [user, loading, error] = useAuthState(auth);

  if (loading) {
    return (
      <div>
        <main>
          <p>Loading...</p>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <main>
          <p>Error: {error.message}</p>
        </main>
      </div>
    );
  }

  return (
    <header className="header comp">
      <h1>
        <Link to="/">Web Dev Roadmap</Link>
      </h1>
      <button
        className="theme"
        onClick={() => {
          changeTheme(theme === "light" ? "dark" : "light");
        }}
      >
        {theme === "light" ? <FaRegMoon /> : <FaRegSun />}
      </button>
      <ul className="flex">
        {!user && (
          <li className="main-list">
            <NavLink className="main-link" to="/Signin">
              {t('signin')}
            </NavLink>
          </li>
        )}
        {!user && (
          <li className="main-list">
            <NavLink className="main-link" to="/Signup">
              {t('signup')}
            </NavLink>
          </li>
        )}
        {user && (
          <li className="main-list">
            <NavLink className="main-link" to="/Basic">
              {t('profile')}
            </NavLink>
          </li>
        )}
        {user && (
          <li className="main-list">
            <NavLink className="main-link" to="/Framework">
              {t('framework')}
            </NavLink>
          </li>
        )}
        {user && (
          <li className="main-list">
            <NavLink className="main-link" to="/Tasks">
              {t('task')}
            </NavLink>
          </li>
        )}

        <li className="main-list lang">
          <p>{t('lang')}</p>
          <ul className="drop-menu">
            <li onClick={() => {
              i18n.changeLanguage("en");
            }}>English {i18n.language === "en" && <i className="fa-solid fa-check"></i>}</li>
            <li dir="rtl" onClick={() => {
              i18n.changeLanguage("ar");
            }}>العربية {i18n.language === "ar" && <i className="fa-solid fa-check"></i>}
            </li>
            <li onClick={() => {
              i18n.changeLanguage("fr");
            }}>French {i18n.language === "fr" && <i className="fa-solid fa-check"></i>}</li>
          </ul>
        </li>

        {user && (
          <li
            onClick={() => {
              const auth = getAuth();
              signOut(auth)
                .then(() => {
                  console.log("success sign out");
                })
                .catch((error) => {
                  console.log("fail");
                });
            }}
            className="main-list"
          >
            <button className="main-link signout">{t('signout')}</button>
          </li>
        )}
      </ul>
    </header>
  );
}
