import React from 'react'
import { Outlet, Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

const PrivateRoute = () => {
    const { isAuthenticated, userType } = useAuth()
    return isAuthenticated && userType === 'user' ? <Outlet /> : <Navigate to="/jobseeker/login" replace />
}

export default PrivateRoute
