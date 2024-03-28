const JobList = ({ job, handleJobClick, route }) => {

    return (
        <>
            <div onClick={() => handleJobClick(job, route)}>
                <h2>{job.title}</h2>
                {job.tags.map((tag, i) => (
                    <div key={i}>{tag}</div>
                ))}
            </div>
        </>

    );
}

export default JobList;