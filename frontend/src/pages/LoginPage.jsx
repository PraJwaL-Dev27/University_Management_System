import { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";
import { FaUniversity } from "react-icons/fa";

function LoginPage() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      const res = await API.post("/api/auth/login", data);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("name", res.data.name); 

      navigate("/dashboard");

    } catch (err) {
      alert("Login failed");
    }
  };

  return (
    <div className="container">
     <div className="auth-header">
  <FaUniversity className="uni-icon" />
  <h1>University Management System</h1>

  {/* 🔥 Divider line */}
  <div className="auth-divider"></div>
</div>
      <h2>Login</h2>

      <input
        name="email"
        value={data.email}
        onChange={handleChange}
        placeholder="Email"
      />

      <input
        name="password"
        value={data.password}
        onChange={handleChange}
        type="password"
        placeholder="Password"
      />

      <button className="primary" onClick={handleSubmit}>
        Login
      </button>

      <p>
        New user? <Link to="/register">Register</Link>
      </p>
    </div>
  );
}

export default LoginPage;