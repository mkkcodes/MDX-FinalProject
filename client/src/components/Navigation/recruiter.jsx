import { Link } from 'react-router-dom'
import { useAuth } from '../../context/authContext';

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
                        <button onClick={logout}>Logout</button>
                    </li>

                </ul>
            </nav>
        </>
    );
}

export default Navigation