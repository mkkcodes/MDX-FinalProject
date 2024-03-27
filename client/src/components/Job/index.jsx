import useFetch from "../../hooks/useFetch";
import 'react-quill/dist/quill.snow.css';
import JobList from "./JobList";
import { useNavigate } from 'react-router-dom';
const Jobs = () => {
    const { data, loading, error } = useFetch('http://localhost:5000/jobs');
    const navigate = useNavigate()

    const handleJobClick = (job) => {
        navigate('/jobseeker/jobs/' + job._id, { state: { job } })
    }
    return (
        <>
            {loading && <p>Loading...</p>}
            {error && <p>Error: {error.message}</p>}
            {data && (
                <div>
                    {data.map((job, index) => (
                        <JobList key={index} job={job} handleJobClick={handleJobClick} />
                    ))}
                </div>
            )}
        </>
    );
}

export default Jobs;