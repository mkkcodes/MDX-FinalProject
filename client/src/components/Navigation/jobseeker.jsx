import { Link } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth';


const Navigation = () => {
    const { logout } = useAuth()

    return (
        <>
            <nav>
                <ul>

                    <li>
                        <Link to="/jobseeker">Home</Link>
                    </li>
                    <li>
                        <Link to="/jobseeker/applied-jobs">Applied Jobs</Link>
                    </li>
                    <li>
                        <Link to="/jobseeker/profile">Profile</Link>
                    </li>
                    <li>
                        <Link to="/jobseeker/leaderboard">Leaderboard</Link>
                    </li>
                    <li>
                        <Link to="/jobseeker/challenges">Challenges</Link>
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