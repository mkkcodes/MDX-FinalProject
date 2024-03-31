
import JobList from "../../components/Job/JobList";

import { useContext } from "react";
import { JobContext } from "../../context/jobContext";
import { useNavigate } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import { useAuth } from "../../hooks/useAuth";
const MyJobs = () => {
    const navigate = useNavigate()
    const { user } = useAuth()
    const { data, loading, error } = useFetch('http://localhost:5000/jobs/recruiter/' + user)
    const handleJobClick = (job) => {
        navigate("/recruiter/jobs/" + job._id, { state: { job } })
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