import React, { useEffect, useState } from "react"
import useFetch from "../../hooks/useFetch"
import Navigation from "../../components/Navigation/jobseeker"
import styles from './jobseeker.module.scss'

const Leaderboard = () => {
    const { data, loading, error } = useFetch('http://localhost:5000/users/leaderboard')
    const [leaderboardData, setLeaderboardData] = useState()
    useEffect(() => {
        if (data) {
            setLeaderboardData(data)
        }
    }, [data])
    return (
        <>
            <Navigation />
            <h1>Leaderboard</h1>
            <div className={`${styles.leaderboard} container`}>

                {loading && <p>Loading...</p>}
                {error && <p>Error</p>}
                {leaderboardData && (
                    <div className={styles.tableWrapper}>
                        <table>
                            <thead>
                                <tr>
                                    <th>Rank</th>
                                    <th>Name</th>
                                    <th>Points</th>
                                    <th>Number of badges</th>
                                    <th>Challenge Completed</th>
                                    <th>Badges</th>
                                </tr>
                            </thead>
                            <tbody>
                                {leaderboardData.map((user, index) => (
                                    <tr key={user._id}>
                                        <td>{index + 1}</td>
                                        <td>{user.name}</td>
                                        <td>{user.rewardPoints}</td>
                                        <td>{user.badgeCount}</td>
                                        <td>{user.completedChallenges}</td>
                                        <td className={styles.tableBadge}>
                                            {user.badges && user.badges.map((badge) => {
                                                return (
                                                    <div key={badge._id}>
                                                        <img src={badge.icon} alt={badge.name} className={styles.badgeIcon} />
                                                    </div>
                                                )
                                            })}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </>
    );
}

export default Leaderboard;