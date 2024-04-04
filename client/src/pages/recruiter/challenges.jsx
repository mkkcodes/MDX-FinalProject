import { useAuth } from "../../hooks/useAuth";
import useFetch from "../../hooks/useFetch";

const Challenges = () => {
    const { user } = useAuth()
    const { data, loading, error } = useFetch(`http://localhost:5000/users/${user}`)

    return (
        <>
            <h1>Challenges</h1>
            {loading && <p>Loading...</p>}
            {error && <p>Error</p>}
            {data && (
                <ul>
                    {data.challenges.map(challenge => (
                        <li key={challenge.challengeID}>
                            <h2>{challenge.name}</h2>
                            <p>{challenge.description}</p>
                            <p>Progress: {challenge.progressStatus}</p>
                            <p>Completion Date: {challenge.completionDate}</p>
                        </li>
                    ))}
                </ul>
            )}
        </>
    );
}

export default Challenges;