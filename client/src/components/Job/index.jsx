import useFetch from "../../hooks/useFetch";
import 'react-quill/dist/quill.snow.css';
import JobList from "./JobList";
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from "react";
const Jobs = () => {
    const { data, loading, error } = useFetch('http://localhost:5000/jobs');
    const [jobs, setJobs] = useState([])
    const navigate = useNavigate()

    useEffect(() => {
        if (data) {
            setJobs(data)
        }
    }, [data])

    const handleJobClick = (job) => {
        navigate('/jobseeker/jobs/' + job._id, { state: { job } })
    }

    const handleSearch = (e) => {
        const search = e.target.value
        const filteredJobs = data.filter(job => {
            return job.title.toLowerCase().includes(search.toLowerCase())
                || job.tags.some((tag) => tag.toLowerCase().includes(search.toLowerCase()))
                || job.location.toLowerCase().includes(search.toLowerCase())
                || job.recruiter.name.toLowerCase().includes(search.toLowerCase())
        })
        setJobs(filteredJobs)
    }
    return (
        <>
            {loading && <p>Loading...</p>}
            {error && <p>Error: {error.message}</p>}
            {jobs && (
                <div className="container">
                    <input type="text" onChange={handleSearch} />
                    {jobs.map((job, index) => (
                        <JobList key={index} job={job} handleJobClick={handleJobClick} />
                    ))}
                </div>
            )}
        </>
    );
}

export default Jobs;