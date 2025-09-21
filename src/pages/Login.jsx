import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();
    const { success } = login(username);

    if (success) {
      navigate("/"); // ✅ redirect to homepage ("/")
    }
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
          <div className="form-row">
            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <button className="button" type="submit">
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
