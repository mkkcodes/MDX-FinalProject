import { useContext } from 'react';
import { Link } from 'react-router-dom'
import { AuthContext } from '../../context/authContext';

const Navigation = () => {
    const { isAuthenticated } = useContext(AuthContext)
    return (
        <>
            <nav>
                <ul>
                    <li>
                        <Link to="/jobseeker">Jobseeker</Link>
                    </li>
                    <li>
                        {isAuthenticated ? <Link to="/jobseeker/logout">Logout</Link> : <Link to="/jobseeker/login">Login</Link>}
                    </li>
                    <li>
                        <Link to="/recruiter">Recruiter</Link>
                    </li>
                    <li>
                        <Link to="/recruiter/login">Login</Link>
                    </li>
                </ul>
            </nav>
        </>
    );
}

export default Navigation