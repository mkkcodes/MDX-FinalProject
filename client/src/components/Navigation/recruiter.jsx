import { Link } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

const Navigation = () => {
    const { logout } = useAuth()

    return (
        <>
            <nav>
                <ul>

                    <li>
                        <Link to="/recruiter">Home</Link>
                    </li>
                    <li>
                        <Link to="/recruiter/profile">Profile</Link>
                    </li>
                    <li>
                        <Link to="/recruiter/my-jobs">Jobs</Link>
                    </li>
                    <li>
                        <Link to="/recruiter/post-jobs">Post Jobs</Link>
                    </li>
                    <li>
                        <button onClick={logout}>Logout</button>
                    </li>

                </ul>
            </nav>
        </>
    );
}

export default Navigation