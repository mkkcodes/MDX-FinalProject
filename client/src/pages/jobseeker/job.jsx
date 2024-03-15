import useFetch from "../../hooks/useFetch";
import parse from 'html-react-parser'
import 'react-quill/dist/quill.snow.css';

const Jobs = () => {
    const { data, loading, error } = useFetch('http://localhost:5000/jobs');
    return (
        <>
            {loading && <p>Loading...</p>}
            {error && <p>Error: {error.message}</p>}
            {data && (
                <div>
                    {data.map((job, index) => (
                        <ul key={index}>
                            <li>{job.title}</li>
                            <li>{parse(job.description)}</li>
                            <li>{job.location}</li>
                            {job.tags.map((tag, index) => (
                                <li key={index}>{tag}</li>
                            ))}
                        </ul>
                    ))}
                </div>
            )}
        </>
    );
}

export default Jobs;