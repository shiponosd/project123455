import React from 'react';
import { useAuthState } from "react-firebase-hooks/auth"; 
import { Navigate } from 'react-router-dom';
import { auth } from '../../firebase';
const PrivetRout = ({children}) => {
    const [user,loading]= useAuthState(auth)
    if (loading) {
    return <p className="text-center mt-10">Loading...</p>;
  }
    if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
    
    

    return children
};

export default PrivetRout;