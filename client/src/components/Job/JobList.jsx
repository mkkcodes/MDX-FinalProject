const JobList = ({ job, handleJobClick }) => {

    return (
        <>
            <div onClick={() => handleJobClick(job)}>
                <h2>{job.title}</h2>
                <p>{job.recruiter.name}</p>
                {job.tags.map((tag, i) => (
                    <div key={i}>{tag}</div>
                ))}
            </div>
        </>

    );
}

export default JobList;