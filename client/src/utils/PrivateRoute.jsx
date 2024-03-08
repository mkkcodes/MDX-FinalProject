import { Outlet, Navigate } from 'react-router-dom'
import { useContext } from 'react'
import { AuthContext } from '../context/authContext'

const PrivateRoute = () => {
    const { isAuthenticated, userType } = useContext(AuthContext)
    return isAuthenticated && userType === 'user' ? <Outlet /> : <Navigate to="/jobseeker/login" replace />
}

export default PrivateRoute
