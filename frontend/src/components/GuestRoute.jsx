import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const GuestRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-dark-900">
        <div className="w-12 h-12 border-4 border-accent-purple border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // If user is already logged in, they shouldn't be here (Login, Register, Landing)
  if (user) {
    return <Navigate to="/discover" replace />;
  }

  return children;
};

export default GuestRoute;
