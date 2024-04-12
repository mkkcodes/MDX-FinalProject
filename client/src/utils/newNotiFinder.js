export const findNewNotifications = (oldNotifications, newNotifications) => {
    if (oldNotifications.length === 0) return newNotifications;
    const oldIds = new Set(oldNotifications.map(notification => notification._id));
    return newNotifications.filter(notification => !oldIds.has(notification._id));
}