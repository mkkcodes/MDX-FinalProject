import React from "react"
import { useAuth } from "../hooks/useAuth"
import { Navigate, Outlet } from "react-router-dom"

const RecruiterPrivateRoute = () => {
    const { isAuthenticated, userType } = useAuth()
    return isAuthenticated && userType === 'recruiter' ? <Outlet /> : <Navigate to="/recruiter/login" />
}

export default RecruiterPrivateRoute;