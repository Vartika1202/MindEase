import { useState } from "react";
import "./LogPage.css";
import "bootstrap/dist/css/bootstrap.min.css";

const API_BASE = import.meta.env.VITE_API_BASE_URL;

function LogPage() {
  const [isLogin, setIsLogin] = useState(true);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleToggle = () => {
    setIsLogin(!isLogin);
    setFormData({
      username: "",
      email: "",
      password: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const endpoint = isLogin
      ? "/user/login"
      : "/user/register";

    try {
      const response = await fetch(`${API_BASE}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(
          isLogin
            ? {
                email: formData.email,
                password: formData.password,
              }
            : {
                email: formData.email,
                username: formData.username,
                password: formData.password,
                dob: "2000-01-01", // required by backend
              }
        ),
      });

      const data = await response.json();

      console.log("Backend response:", data);

      if (!response.ok) {
        alert(data.detail || "Something went wrong");
        return;
      }

      if (isLogin) {
        alert("Login successful!");

        // If your login returns JWT:
        if (data.access_token) {
          localStorage.setItem("token", data.access_token);
        }
      } else {
        alert("Account created successfully!");
        setIsLogin(true);
      }

    } catch (error) {
      console.error("Error:", error);
      alert("Server not reachable");
    }
  };

  return (
    <div className="login-signup-page d-flex align-items-center justify-content-center">
      <div className="auth-card p-4 shadow">
        <h3 className="text-center mb-4">
          {isLogin ? "Login" : "Sign Up"}
        </h3>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="mb-3">
              <label className="form-label">Username</label>
              <input
                type="text"
                className="form-control"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-dark w-100">
            {isLogin ? "Login" : "Create Account"}
          </button>
        </form>

        <div className="text-center mt-3">
          <small>
            {isLogin
              ? "Don't have an account?"
              : "Already have an account?"}
          </small>
          <br />
          <button
            onClick={handleToggle}
            className="btn btn-link p-0"
          >
            {isLogin ? "Sign Up" : "Login"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default LogPage;