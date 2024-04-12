import { useEffect, useState } from "react";
import Navigation from "../../components/Navigation/recruiter";
import { useAuth } from "../../hooks/useAuth";
import useFetch from "../../hooks/useFetch";
import BarGraph from "../../components/BarGraph/BarGraph";
import styles from './recruiter.module.scss'

const RHome = () => {
    const { user } = useAuth()
    const { data, loading, error } = useFetch('http://localhost:5000/recruiters/statistics/' + user)
    const [recruiterData, setRecruiterData] = useState()

    useEffect(() => {
        if (data) {
            setRecruiterData(data)
        }
    }, [data])

    return (
        <>
            <Navigation />
            {loading && <p>Loading...</p>}
            {error && <p>Error</p>}
            {recruiterData && (
                <div className="container">
                    <h1>Dashboard</h1>
                    <div className="flex justify-center flex-wrap gap-2">
                        <div className={styles.dashboardItems}>
                            {recruiterData.jobs.map((job) => (
                                <div key={job._id} className={styles.dashboardItem}>
                                    <h2>{job.title}</h2>
                                    <p>Applicants: {job.applicants.length}</p>
                                    <p>Reviewed: {job.applicants.filter(applicant => applicant.status === 'Reviewed').length}</p>
                                    <p>Shortlisted: {job.applicants.filter(applicant => applicant.status === 'Shortlisted').length}</p>
                                </div>
                            ))}
                        </div>
                        <div className={styles.graphWrapper}>
                            <BarGraph recruiterData={recruiterData} />
                        </div>
                    </div>

                </div>
            )}
        </>
    );
}

export default RHome;