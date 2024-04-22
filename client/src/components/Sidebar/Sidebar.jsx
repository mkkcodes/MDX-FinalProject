import React from 'react';
import { Link, useMatch } from 'react-router-dom';
import styles from './sidebar.module.scss';

const Sidebar = ({ sidebar, routes }) => {
    return (
        <div className={sidebar ? styles.sidebarClicked : styles.sidebar}>
            <div className={`flex flex-column fw-500 ${styles.sidebarWrapper}`}>
                <div className="flex-column">
                    {routes.map((route, index) => {
                        const match = useMatch(route.path)
                        return (
                            <div key={index} className={`${match ? styles.active : ''} ${styles.sidebarItem}`}>
                                <Link to={route.path}>{route.name}</Link>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    );
}

export default Sidebar;