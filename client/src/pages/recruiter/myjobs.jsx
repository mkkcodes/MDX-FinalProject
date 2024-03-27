import { useNavigate } from "react-router-dom";
import JobList from "../../components/Job/JobList";
import { useAuth } from "../../hooks/useAuth";
import useFetch from "../../hooks/useFetch";
const MyJobs = () => {
    const { user } = useAuth()
    const { data, error, loading } = useFetch('http://localhost:5000/jobs/recruiter/' + user)
    const navigate = useNavigate()
    const handleJobClick = (job) => {
        navigate('/recruiter/jobs/' + job._id, { state: { job } })
    }
    return (
        <>
            <h1>My Jobs</h1>
            {loading && <p>Loading...</p>}
            {error && <p>{error}</p>}
            {data && data.map((job, index) => (
                <JobList key={index} job={job} handleJobClick={handleJobClick} />
            ))}
        </>
    );
}

export default MyJobs;