
import JobList from "../../components/Job/JobList";

import { useContext } from "react";
import { JobContext } from "../../context/jobContext";
const MyJobs = () => {

    const { jobs, error, loading, handleJobClick } = useContext(JobContext)

    return (
        <>
            <h1>My Jobs</h1>
            {loading && <p>Loading...</p>}
            {error && <p>{error}</p>}
            {jobs && jobs.map((job, index) => (
                <JobList key={index} job={job} handleJobClick={handleJobClick} route={"/recruiter/jobs/" + job._id} />
            ))}
        </>
    );
}

export default MyJobs;