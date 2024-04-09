export const timeDifference = (date) => {
    const now = new Date();
    const timeDiff = Math.abs(now - date);
    const minutesDiff = Math.floor(timeDiff / (1000 * 60));
    const hoursDiff = Math.floor(minutesDiff / 60);
    const daysDiff = Math.floor(hoursDiff / 24);

    if (daysDiff > 0) {
        return `${daysDiff} day${daysDiff > 1 ? 's' : ''} ago`;
    } else if (hoursDiff > 0) {
        return `${hoursDiff} hour${hoursDiff > 1 ? 's' : ''} ago`;
    } else if (minutesDiff > 0) {
        return `${minutesDiff} minute${minutesDiff > 1 ? 's' : ''} ago`;
    } else {
        return 'Just now';
    }
}