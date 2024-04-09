import { useContext } from "react";
import { UserContext } from "../../context/userContext";
import Navigation from "../../components/Navigation/jobseeker";
import NotificationList from "../../components/Notifications/NotificationList";

const Notifications = () => {
    const { userData } = useContext(UserContext)

    return (
        <>
            <Navigation />
            <div className="container">
                <h1>Notifications</h1>
                {userData.notifications && userData.notifications.length > 0 ?
                    <NotificationList notifications={userData.notifications} /> :
                    <p>No notifications</p>
                }
            </div>
        </>
    );
}

export default Notifications;