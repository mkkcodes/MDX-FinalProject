import { Link, useMatch } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth';
import styles from './nav.module.scss'

const Navigation = () => {
    const { logout } = useAuth()
    const routes = [
        { path: '/jobseeker', name: 'Home' },
        { path: '/jobseeker/applied-jobs', name: 'Applied Jobs' },
        { path: '/jobseeker/profile', name: 'Profile' },
        { path: '/jobseeker/leaderboard', name: 'Leaderboard' },
        { path: '/jobseeker/challenges', name: 'Challenges' }
    ]
    return (
        <>
            <nav className={styles.navigation}>
                <h2 className="logo">Quest Code</h2>
                <ul className={styles.navList}>
                    {routes.map((route, index) => {
                        const match = useMatch(route.path)
                        return (
                            <li key={index} className={`${match ? styles.active : ''} ${styles.navItems}`}>
                                <Link to={route.path}>{route.name}</Link>
                            </li>
                        )
                    })}
                    <li>
                        <button className={styles.logout} onClick={logout}>Logout</button>
                    </li>
                </ul>
            </nav>
        </>
    );
}

export default Navigation