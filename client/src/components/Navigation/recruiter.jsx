import { Link, useMatch } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import styles from './nav.module.scss'

const Navigation = () => {
    const { logout } = useAuth()
    const routes = [
        { path: '/recruiter', name: 'Home' },
        { path: '/recruiter/profile', name: 'Profile' },
        { path: '/recruiter/my-jobs', name: 'Jobs' },
        { path: '/recruiter/post-jobs', name: 'Post Jobs' }
    ]
    return (
        <>
            <nav className={styles.navigation}>
                <h2 className="logo">QuestCode</h2>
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