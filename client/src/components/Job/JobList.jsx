import { useNavigate } from "react-router-dom"

const JobList = ({ job }) => {

    const navigate = useNavigate()

    const handleJobClick = (job) => {
        navigate('/jobseeker/jobs/' + job._id, { state: { job } })
    }
    return (
        <>
            <div onClick={() => handleJobClick(job)}>
                <h2>{job.title}</h2>
                {job.tags.map((tag, i) => (
                    <div key={i}>{tag}</div>
                ))}
            </div>
        </>

    );
}

export default JobList;