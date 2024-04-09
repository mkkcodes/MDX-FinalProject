import { timeDifference } from '../../utils/timeCalculator';
import styles from './notification.module.scss'

const NotificationList = ({ notifications }) => {
    return (
        <>
            <div className={styles.notifications}>
                <h1>Notifications</h1>
                {notifications.slice(-5).reverse().map((notification, index) => {
                    const date = new Date(notification.date);
                    const formattedDate = timeDifference(date);
                    return (
                        <div key={index} className={styles.notiItems}>
                            <p className="fw-700 text-20">{notification.title}</p>
                            <p className="text-14">{notification.message}</p>
                            <p className={styles.time}>{formattedDate}</p>
                        </div>
                    );
                })}
            </div>
        </>
    );
}

export default NotificationList;