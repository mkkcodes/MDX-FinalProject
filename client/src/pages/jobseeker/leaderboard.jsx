import { useEffect, useState } from "react"
import useFetch from "../../hooks/useFetch"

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
            <h1>Leaderboard</h1>
            {loading && <p>Loading...</p>}
            {error && <p>Error</p>}
            {leaderboardData && (
                <table>
                    <thead>
                        <tr>
                            <th>Rank</th>
                            <th>Name</th>
                            <th>Points</th>
                            <th>Number of badges</th>
                        </tr>
                    </thead>
                    <tbody>
                        {leaderboardData.map((user, index) => (
                            <tr key={user._id}>
                                <td>{index + 1}</td>
                                <td>{user.name}</td>
                                <td>{user.rewardPoints}</td>
                                <td>{user.badgeCount}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </>
    );
}

export default Leaderboard;