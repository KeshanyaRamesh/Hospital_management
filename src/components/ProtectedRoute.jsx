import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const savedUser =
    JSON.parse(localStorage.getItem("user")) || null;

  const isLoggedIn = savedUser?.isLoggedIn === true;

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;