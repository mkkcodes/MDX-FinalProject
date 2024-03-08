import useFetch from "../../hooks/useFetch";
const Jobs = () => {
    const { data, loading, error } = useFetch('http://localhost:5000/jobs');
    return (
        <>
            {loading && <p>Loading...</p>}
            {error && <p>Error: {error.message}</p>}
            {data && (
                <div>
                    {data.map((job) => (
                        <ul key={job.id}>
                            <li>{job.title}</li>
                            <li>{job.description}</li>
                            <li>{job.location}</li>
                            {job.tags.map((tag) => (
                                <li key={tag}>{tag}</li>
                            ))}
                        </ul>
                    ))}
                </div>
            )}
        </>
    );
}

export default Jobs;