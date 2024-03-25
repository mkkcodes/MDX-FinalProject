import useFetch from "../../hooks/useFetch";
import 'react-quill/dist/quill.snow.css';
import JobList from "./JobList";

const Jobs = () => {
    const { data, loading, error } = useFetch('http://localhost:5000/jobs');
    return (
        <>
            {loading && <p>Loading...</p>}
            {error && <p>Error: {error.message}</p>}
            {data && (
                <div>
                    {data.map((job, index) => (
                        <JobList key={index} job={job} />
                    ))}
                </div>
            )}
        </>
    );
}

export default Jobs;