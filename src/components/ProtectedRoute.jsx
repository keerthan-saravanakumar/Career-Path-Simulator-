import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { currentUser, loading } = useAuth();

  if (loading) {
    return <div className="text-center mt-10">Loading...</div>;
  }


  if (!currentUser) {
    return <Navigate to="/login" />;
  }


  return children;
};

export default ProtectedRoute;