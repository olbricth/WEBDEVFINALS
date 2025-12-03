import { useState } from "react"
import { useAuth } from "../context/AuthContext"

export default function Login({ onSwitchToRegister }) {
  const { login } = useAuth()   // ✅ get login from context
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  function handleSubmit(e) {
    e.preventDefault()
    if (username === "olbricth" && password === "8563423") {
      login("sample-token")   // ✅ updates context + localStorage
    } else {
      alert("Invalid credentials")
    }
  }

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <h1>Welcome Back</h1>
        <p>Sign in to your account</p>

        <label>Username</label>
        <input
          type="text"
          placeholder="@ olbricth"
          value={username}
          onChange={e => setUsername(e.target.value)}
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button type="submit">Sign In</button>
        <button type="button" onClick={onSwitchToRegister}>Register</button>
      </form>

      {/* ✅ Embedded CSS */}
      <style>
        {`
          .login-page {
            height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            background: linear-gradient(135deg, #3b82f6, #9333ea);
            font-family: sans-serif;
          }

          .login-form {
            background-color: white;
            padding: 40px;
            border-radius: 12px;
            box-shadow: 0 8px 24px rgba(0,0,0,0.2);
            display: flex;
            flex-direction: column;
            gap: 14px;
            width: 320px;
            text-align: center;
          }

          .login-form h1 {
            margin-bottom: 4px;
            font-size: 24px;
            color: #1e293b;
          }

          .login-form p {
            margin: 0;
            font-size: 14px;
            color: #475569;
          }

          .login-form label {
            text-align: left;
            font-size: 13px;
            color: #334155;
            margin-top: 12px;
          }

          .login-form input {
            padding: 10px;
            border: 1px solid #cbd5e1;
            border-radius: 6px;
            font-size: 14px;
          }

          .login-form button {
            margin-top: 20px;
            padding: 10px;
            background: linear-gradient(to right, #3b82f6, #9333ea);
            color: white;
            border: none;
            border-radius: 6px;
            font-size: 16px;
            cursor: pointer;
          }

          .login-form button:hover {
            opacity: 0.9;
          }

          .register-btn {
            margin-top: 10px;
            background: #22c55e;
          }

          .login-form footer {
            margin-top: 30px;
            font-size: 11px;
            color: #94a3b8;
          }
        `}
      </style>
    </div>
  )
}