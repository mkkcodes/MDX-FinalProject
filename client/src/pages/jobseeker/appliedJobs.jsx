import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import useFetch from "../../hooks/useFetch";
import parse from "html-react-parser";

const AppliedJobs = () => {
    const { user } = useAuth()
    const { data, loading, error } = useFetch('http://localhost:5000/jobs/applied/' + user)
    const [detail, setDetail] = useState(null)

    const showJobDetails = (job) => {
        setDetail(job)
    }
    return (
        <div className="container">
            <h1>Applied Jobs</h1>
            {loading && <p>Loading...</p>}
            {error && <p>Error: {error}</p>}
            {data && data.map((job, index) => (
                <div key={index} onClick={() => showJobDetails(job)} className="card">
                    <h2>{job.jobTitle}</h2>
                    <p>{job.recruiterName}</p>
                    <p>{job.location}</p>
                    <p>{job.salary}</p>
                    <p>{job.status}</p>
                </div>
            ))}
            {detail && (
                <div className="card">
                    <h2>{detail.jobTitle}</h2>
                    <p>{detail.recruiterName}</p>
                    <div>{parse(detail.description)}</div>
                    <p>{detail.tags.join(", ")}</p>
                    <p>{detail.location}</p>
                    <p>{detail.salary}</p>
                    <p>{detail.status}</p>
                    <p>{detail.message}</p>
                </div>
            )}
        </div>
    );
}

export default AppliedJobs;