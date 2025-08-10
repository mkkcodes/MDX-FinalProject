import { useState } from "react";
import { useAuth } from "../../../hooks/useAuth";
import useFetch from "../../../hooks/useFetch";
import parse from "html-react-parser";
import styles from './appliedJobs.module.scss'
import Navigation from "../../../components/Navigation/jobseeker";
import CloseIcon from '@mui/icons-material/Close';

const AppliedJobs = () => {
    const { user } = useAuth()
    const { data, loading, error } = useFetch('http://localhost:8000/jobs/applied/' + user)
    const [detail, setDetail] = useState(null)

    const showJobDetails = (job) => {
        setDetail(job)
    }
    return (
        <>
            <Navigation />
            <div className="container">
                <h1>Applied Jobs</h1>
                <div className={styles.jobContainer}>
                    <div className={styles.jobDesc}>
                        {loading && <p>Loading...</p>}
                        {error && <p>Error: {error}</p>}
                        {data && data.map((job, index) => (
                            <div key={index} onClick={() => showJobDetails(job)} className="card">
                                <h2>{job.jobTitle}</h2>
                                <p>{job.recruiterName}</p>
                                <p>{job.location}</p>
                                <p>{job.salary}</p>
                                <p>{job.status}</p>
                            </div>
                        ))}
                    </div>
                    {detail && (
                        <div className={`card ${styles.detail}`}>
                            <div className={styles.close} onClick={() => setDetail(null)}><CloseIcon /></div>
                            <h2>{detail.jobTitle}</h2>
                            <p>{detail.recruiterName}</p>
                            <div>{parse(detail.description)}</div>
                            <p>{detail.tags.join(", ")}</p>
                            <p>{detail.location}</p>
                            <p>{detail.salary}</p>
                            <p>{detail.status}</p>
                            <p>{detail.message}</p>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

export default AppliedJobs;