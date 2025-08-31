import React from "react";
import { NavLink, Outlet, Link } from "react-router-dom"; // child nodes ko render karega
import { useAuth } from "../context/AuthProvider";

function RootLayout() {
  const { isLoggedIn, setIsLoggedIn } = useAuth(); // ✅ use global state
  return (
    <div>
      <h1>Nav</h1>
      <nav>
        <ul>
          <li>
            <NavLink
              to="/"
              className={({ isActive }) => {
                //classname dene ki property sirf navlink ke pass hoti hai
                return isActive ? "active" : null;
              }}
            >
              home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="about"
              className={({ isActive }) => {
                //classname dene ki property sirf navlink ke pass hoti hai
                return isActive ? "active" : null;
              }}
            >
              about
            </NavLink>
          </li>
          <li>
            <NavLink
              to="contact"
              className={({ isActive }) => {
                //classname dene ki property sirf navlink ke pass hoti hai
                return isActive ? "active" : null;
              }}
            >
              contact
            </NavLink>
          </li>

          <li>
            <NavLink
              to="posts"
              className={({ isActive }) => {
                //classname dene ki property sirf navlink ke pass hoti hai
                return isActive ? "active" : null;
              }}
            >
              post
            </NavLink>
          </li>
          <li>
            {!isLoggedIn && (
              <NavLink
                to="login"
                className={({ isActive }) => {
                  //classname dene ki property sirf navlink ke pass hoti hai
                  return isActive ? "active" : null;
                }}
              >
                Login
              </NavLink>
            )}
          </li>
        </ul>
        {isLoggedIn && (
          <button
            onClick={() => {
              setIsLoggedIn(false);
            }}
          >
            Logout
          </button>
        )}
      </nav>
      <hr />
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default RootLayout;
