import { useContext, useEffect, useState } from "react"
import useFetch from "../../hooks/useFetch"
import Navigation from "../../components/Navigation/jobseeker"
import styles from './jobseeker.module.scss'
import { UserContext } from "../../context/userContext"

const Leaderboard = () => {
    const { data, loading, error } = useFetch('http://localhost:5000/users/leaderboard')
    const [leaderboardData, setLeaderboardData] = useState()
    const { userData } = useContext(UserContext)
    useEffect(() => {
        if (data) {
            setLeaderboardData(data)
        }
    }, [data])
    return (
        <>
            <Navigation />
            <div className="container">
                <h1>Leaderboard</h1>
                {loading && <p>Loading...</p>}
                {error && <p>Error</p>}
                {leaderboardData && userData && (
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
                                        <td>{userData.challenges && userData.challenges.filter(challenge => challenge.progressStatus === challenge.processGoal).length}</td>
                                        <td className={styles.tableBadge}>
                                            {userData.badges?.map((badge) => {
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