import { useContext } from "react";
import { AuthContext } from "../context/authContext";
import { Navigate, Outlet } from "react-router-dom"

const RecruiterPrivateRoute = () => {
    const { isAuthenticated, userType } = useContext(AuthContext)
    return isAuthenticated && userType === 'recruiter' ? <Outlet /> : <Navigate to="/recruiter/login" />
}

export default RecruiterPrivateRoute;