import { useContext } from 'react';
import { Link } from 'react-router-dom'
import { AuthContext } from '../../context/authContext';

const Navigation = () => {
    const { logout, isAuthenticated, userType } = useContext(AuthContext)

    return (
        <>
            <nav>
                <ul>
                    <li>
                        <Link to="/">Home</Link>
                    </li>
                    <li>
                        <Link to="/jobseeker">Jobseeker</Link>
                    </li>
                    <li>
                        {isAuthenticated && userType === 'user' ? <button onClick={logout}>Logout</button> : <Link to="/jobseeker/login">Login</Link>}
                    </li>
                    <li>
                        <Link to="/recruiter">Recruiter</Link>
                    </li>
                    <li>
                        {isAuthenticated && userType === 'recruiter' ? <button onClick={logout}>Logout</button> : <Link to="/recruiter/login">Login</Link>}
                    </li>
                </ul>
            </nav>
        </>
    );
}

export default Navigation