import React from "react";
import { useAuth } from "../context/AuthProvider";
//after login kahi aur redirect krna hai so we use usenavigate
// but navigate ke baad jb hm back jate hai to phir se login pe aa ja rahe hai so we use replace ye browser se login ko hata dega ya skip kar dega
import { useNavigate } from "react-router-dom";

function Login() {
  const { login, setIsLoggedIn } = useAuth(); // ✅ use global login function
  const navigate = useNavigate();
  function Login() {
    setIsLoggedIn(true);
    navigate("/", { replace: true });
  }
  return (
    <div>
      <h1>login</h1>
      <button onClick={Login}>Login</button>
    </div>
  );
}

export default Login;
