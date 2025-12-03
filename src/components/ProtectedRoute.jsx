import { useAuth } from "../context/AuthContext"
import { Navigate } from "react-router-dom"

export default function ProtectedRoute({ children }) {
  const { token } = useAuth()

  if (!token) {
    return (
      <div className="denied">
        Access denied. Please log in.
        <style>
          {`
            .denied {
              height: 100vh;
              display: flex;
              justify-content: center;
              align-items: center;
              background-color: #1e293b;
              color: white;
              font-family: sans-serif;
              font-size: 18px;
            }
          `}
        </style>
      </div>
    )
  }

  return children
}