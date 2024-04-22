import useFetch from "../../hooks/useFetch";
import 'react-quill/dist/quill.snow.css';
import JobList from "./JobList";
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from "react";
import JobDetails from "./jobDetails";
import styles from './jobs.module.scss'
const Jobs = () => {
    const { data, loading, error } = useFetch('http://localhost:5000/jobs');
    const [jobs, setJobs] = useState([])
    const [searchValue, setSearchValue] = useState('')
    const [jobDetails, setJobDetails] = useState(null)


    useEffect(() => {
        if (data) {
            setJobs(data)
        }
    }, [data])

    const handleJobClick = (job) => {
        setJobDetails(job)
    }

    const handleSearch = (search) => {
        setSearchValue(search)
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
                    <h1 className="mb-1">Jobs</h1>
                    <div className="flex justify-center">
                        <input
                            type="text"
                            value={searchValue}
                            onChange={(e) => handleSearch(e.target.value)}
                            className="searchbar"
                            placeholder="Search for jobs"
                        />
                    </div>
                    <div className="flex justify-between gap-1">
                        <div className={styles.jobDesc}>
                            {jobs.map((job, index) => (
                                <JobList key={index} job={job} handleJobClick={handleJobClick} handleSearch={handleSearch
                                } />
                            ))}
                        </div>
                        {jobDetails && <JobDetails job={jobDetails} setJobDetails={setJobDetails} />}
                    </div>
                </div>
            )}
        </>
    );
}

export default Jobs;