import { Navigate } from 'react-router-dom';
import { useAuth } from '../Context/useAuth';

// Wraps any page that requires the user to be logged in.
// If no token found → redirect to /login automatically.
export default function ProtectedRoute({ children }) {
  const { authChecked, isAuthenticated } = useAuth();
  if (!authChecked) return null;
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}
