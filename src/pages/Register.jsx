import { useState } from "react"

export default function Register({ onRegisterSuccess }) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  function handleSubmit(e) {
    e.preventDefault()
    // For now, just save credentials in localStorage
    localStorage.setItem("registeredUser", JSON.stringify({ username, password }))
    alert("Registration successful! Please log in.")
    onRegisterSuccess()
  }

  return (
    <div className="register-page">
      <form className="register-form" onSubmit={handleSubmit}>
        <h2>Create Account</h2>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <button type="submit">Register</button>
      </form>

      <style>
        {`
          .register-page {
            height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            background: linear-gradient(135deg, #9333ea, #3b82f6);
            font-family: sans-serif;
          }
          .register-form {
            background: #fff;
            padding: 30px;
            border-radius: 10px;
            display: flex;
            flex-direction: column;
            gap: 12px;
            width: 300px;
            box-shadow: 0 8px 24px rgba(0,0,0,0.2);
          }
          .register-form input {
            padding: 10px;
            border: 1px solid #cbd5e1;
            border-radius: 6px;
          }
          .register-form button {
            padding: 10px;
            background: #2563eb;
            color: white;
            border: none;
            border-radius: 6px;
            cursor: pointer;
          }
        `}
      </style>
    </div>
  )
}