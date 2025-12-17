import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

const ProtectedRoute = ({ isAuth, isAdmin }) => {

    if (!isAuth) {
        return <Navigate to="/login" replace />;
    }

    if(isAdmin) {
        return <Outlet replace />;
    }

  
}

export default React.memo(ProtectedRoute)