import React from 'react'
import { Link, useMatch } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import styles from './nav.module.scss'
import Sidebar from '../Sidebar/Sidebar'
import { Menu as MenuIcon, Notifications as NotificationsIcon, Close as CloseIcon } from '@mui/icons-material';
import { useState } from 'react';

const Navigation = () => {
    const { logout } = useAuth()
    const [sidebar, setSidebar] = useState(false)
    const routes = [
        { path: '/recruiter', name: 'Home' },
        { path: '/recruiter/profile', name: 'Profile' },
        { path: '/recruiter/my-jobs', name: 'Jobs' },
        { path: '/recruiter/post-jobs', name: 'Post Jobs' }
    ]
    return (
        <>
            <Sidebar sidebar={sidebar} routes={routes} />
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
                <ul className={styles.mobileNav}>
                    <li>
                        {!sidebar ?
                            <MenuIcon className={styles.muiIcon} onClick={() => setSidebar(!sidebar)} />
                            : <CloseIcon className={styles.muiIcon} onClick={() => setSidebar(!sidebar)} />
                        }
                    </li>
                </ul>
            </nav>
        </>
    );
}

export default Navigation