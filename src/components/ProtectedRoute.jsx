import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = () => {
  const { user } = useAuth();

  // If no user is found in context, redirect to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // If user exists, render the child routes (Dashboard, Profile, etc.)
  return <Outlet />;
};

export default ProtectedRoute;