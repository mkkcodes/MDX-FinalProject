import { createContext, useState, useEffect } from 'react'
import axios from 'axios'
import { useAuth } from '../hooks/useAuth'
import { useNavigate } from 'react-router-dom'

export const JobContext = createContext()

export const JobContextProvider = ({ children }) => {
    const [jobs, setJobs] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [selectedJob, setSelectedJob] = useState({})
    const { user } = useAuth()
    const navigate = useNavigate()

    useEffect(() => {
        const fetchJobs = async () => {
            await axios.get('http://localhost:8000/jobs/recruiter/' + user)
                .then((response) => {
                    setJobs(response.data)
                    setLoading(false)
                })
                .catch((error) => {
                    setError(error)
                    setLoading(false)
                })
        }
        fetchJobs()
    }, [user])

    const handleJobClick = (job, route) => {
        setSelectedJob(job)
        console.log("selected job is ", selectedJob)
        navigate(route, { state: { job } })
    }

    return (
        <JobContext.Provider value={{ jobs, loading, error, selectedJob, setSelectedJob, handleJobClick }}>
            {children}
        </JobContext.Provider>
    )
}