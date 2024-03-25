import { useAuth } from "../../hooks/useAuth";
import useFetch from "../../hooks/useFetch";
import Navigation from "../../components/Navigation/jobseeker";
const Profile = () => {
    const { user } = useAuth()
    const { data, loading, error } = useFetch(`http://localhost:5000/users/${user}`)
    return (
        <>
            <Navigation />
            {loading && <p>Loading...</p>}
            {error && <p>Error: {error.message}</p>}
            {data && (
                <div>
                    <h1>{data.name}</h1>
                    <p>{data.email}</p>
                    <p>{data.location}</p>
                    <p>{data.description}</p>
                    <img src={data.image} alt={data.name} />
                </div>
            )}
        </>
    );
}

export default Profile;