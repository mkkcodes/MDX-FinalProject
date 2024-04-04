const Notifications = ({ notifications }) => {
    return (
        <>
            <h1>Notifications</h1>
            {notifications.reverse().map((notification, index) => (
                <div key={index}>
                    <p>{notification.title}</p>
                    <p>{notification.message}</p>
                    <p>{notification.date}</p>
                </div>
            ))}
        </>
    );
}

export default Notifications;