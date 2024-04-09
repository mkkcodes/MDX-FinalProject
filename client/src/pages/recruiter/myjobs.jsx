
import JobList from "../../components/Job/JobList";

import { useNavigate } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import { useAuth } from "../../hooks/useAuth";
import Navigation from "../../components/Navigation/recruiter";
import { useEffect, useState } from "react";
const MyJobs = () => {
    const navigate = useNavigate()
    const { user } = useAuth()
    const { data, loading, error } = useFetch('http://localhost:5000/jobs/recruiter/' + user)
    const [jobs, setJobs] = useState()
    const [searchValue, setSearchValue] = useState('')
    useEffect(() => {
        if (data) {
            setJobs(data)
        }
    }, [data])
    const handleJobClick = (job) => {
        navigate("/recruiter/jobs/" + job._id, { state: { job } })
    }

    const handleSearch = (search) => {
        setSearchValue(search)
        const filteredJobs = data.filter(job => {
            return job.title.toLowerCase().includes(search.toLowerCase())
                || job.tags.some((tag) => tag.toLowerCase().includes(search.toLowerCase()))
        })
        setJobs(filteredJobs)
    }

    return (
        <>
            <Navigation />

            {loading && <p>Loading...</p>}
            {error && <p>{error}</p>}
            {jobs &&
                <div className="container">
                    <h1>My Jobs</h1>
                    <div className="flex justify-center">
                        <input
                            type="text"
                            value={searchValue}
                            onChange={(e) => handleSearch(e.target.value)}
                            className="searchbar"
                            placeholder="Search for jobs"
                        />
                    </div>
                    {jobs.map((job, index) => (
                        <JobList key={index} job={job} handleJobClick={handleJobClick} handleSearch={handleSearch} />
                    ))}
                </div>
            }
        </>
    );
}

export default MyJobs;