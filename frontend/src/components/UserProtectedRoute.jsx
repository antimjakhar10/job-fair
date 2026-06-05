import { Navigate } from "react-router-dom";
import { useUserAuth } from "../context/UserAuthContext";

function UserProtectedRoute({ children }) {
  const { user, loading } = useUserAuth();

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#f5f7fb]">
        <p className="font-bold text-slate-500">Loading...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/user-login" replace />;
  }

  return children;
}

export default UserProtectedRoute;