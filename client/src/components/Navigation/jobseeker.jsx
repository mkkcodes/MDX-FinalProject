import { Link, useMatch } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth';
import styles from './nav.module.scss'
import { useContext, useEffect, useState } from 'react';
import NotificationList from '../Notifications/NotificationList';
import { UserContext } from '../../context/userContext';
import axios from 'axios';
import { Menu as MenuIcon, Notifications as NotificationsIcon, Close as CloseIcon } from '@mui/icons-material';
import Sidebar from '../Sidebar/Sidebar';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { PopupContext } from '../../context/popupContext';

const Navigation = () => {
    const { logout } = useAuth()
    const [isNotiOpen, setIsNotiOpen] = useState(false);
    const { userData, setUserData } = useContext(UserContext)
    const [sidebar, setSidebar] = useState(false)
    const { isPopup, setIsPopup, notiData, setNotiData, notify } = useContext(PopupContext)

    const routes = [
        { path: '/jobseeker', name: 'Home' },
        { path: '/jobseeker/applied-jobs', name: 'Applied Jobs' },
        { path: '/jobseeker/profile', name: 'Profile' },
        { path: '/jobseeker/leaderboard', name: 'Leaderboard' }
    ]
    let numberOfNotOpened = 0
    if (userData.notifications) {
        numberOfNotOpened = userData.notifications.filter(noti => noti.isNotOpened).length
    }
    const handleClick = async () => {
        setIsNotiOpen(!isNotiOpen)
        if (numberOfNotOpened === 0) return
        await axios.put('http://localhost:8000/users/notification/' + userData._id, {}, { withCredentials: true })
            .then(res => {
                setUserData(res.data)
            }).catch(err => {
                console.log(err)
            })
    }


    useEffect(() => {
        if (notiData) {
            notiData.map(noti => {
                if (noti.notiType === 'challenge success') {
                    toast(<div>
                        <h3>{noti.title}</h3>
                        <p>{noti.message}</p>
                    </div>
                        , {
                            position: "top-right",
                            autoClose: 8000,
                            hideProgressBar: false,
                            closeOnClick: true,
                            pauseOnHover: true,
                            draggable: true,
                            progress: undefined,
                            theme: "light",
                        });
                }
                if (noti.notiType === 'reward points') {
                    toast.info(
                        <div>
                            <h3>{noti.title}</h3>
                            <p>{noti.message}</p>
                        </div>
                    ), {
                        position: "top-right",
                        autoClose: 8000,
                        hideProgressBar: false,
                        closeOnClick: true,
                        pauseOnHover: true,
                        draggable: true,
                        progress: undefined,
                        theme: "light",
                    }
                }
                if (noti.notiType === 'job application') {
                    toast.success(
                        <div>
                            <h3>{noti.title}</h3>
                            <p>{noti.message}</p>
                        </div>
                    ), {
                        position: "top-right",
                        autoClose: 8000,
                        hideProgressBar: false,
                        closeOnClick: true,
                        pauseOnHover: true,
                        draggable: true,
                        progress: undefined,
                        theme: "light",
                    }
                }
                if (noti.notiType === 'heart') {
                    toast.success(
                        <div>
                            <h3>{noti.title}</h3>
                            <p>{noti.message}</p>
                        </div>
                    ), {
                        position: "top-right",
                        autoClose: 8000,
                        hideProgressBar: false,
                        closeOnClick: true,
                        pauseOnHover: true,
                        draggable: true,
                        progress: undefined,
                        theme: "light",
                    }
                }
            })
            setNotiData(null)
        }

        setIsPopup(false)

    }, [notiData])

    return (
        <>
            <Sidebar sidebar={sidebar} routes={routes} />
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
                    <li className={styles.notiButton} onClick={handleClick}>
                        <NotificationsIcon className={styles.muiIcon} />
                        {numberOfNotOpened > 0 &&
                            <span className={styles.notiBadge}>{numberOfNotOpened}</span>
                        }
                    </li>
                    <li>
                        <button className={styles.logout} onClick={logout}>Logout</button>
                    </li>
                </ul>
                <ul className={styles.mobileNav}>
                    <li className={styles.notiButton} onClick={handleClick}>
                        <NotificationsIcon className={styles.muiIcon} />
                        {numberOfNotOpened > 0 &&
                            <span className={styles.notiBadge}>{numberOfNotOpened}</span>
                        }
                    </li>
                    <li>
                        {!sidebar ?
                            <MenuIcon className={styles.muiIcon} onClick={() => setSidebar(!sidebar)} />
                            : <CloseIcon className={styles.muiIcon} onClick={() => setSidebar(!sidebar)} />
                        }
                    </li>
                </ul>
                {isNotiOpen && userData.notifications && userData.notifications.length > 0 &&
                    <NotificationList notifications={userData.notifications} />
                }
            </nav>
            <ToastContainer />
        </>
    );
}

export default Navigation