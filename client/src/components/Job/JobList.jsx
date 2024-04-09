import styles from './jobs.module.scss'

const JobList = ({ job, handleJobClick, handleSearch }) => {

    return (
        <>
            <div className="card">
                <div className="flex gap-1">
                    <img className={styles.jobImage} src={job.recruiter.image} alt="image" />
                    <div>
                        <h2 className="pointer" onClick={() => handleJobClick(job)}>{job.title}</h2>
                        <p>{job.recruiter.name}</p>
                        <p>{job.location}</p>
                    </div>
                </div>
                <div className={styles.tags}>
                    {job.tags.map((tag, i) => (
                        <div
                            className={`${styles.tag} ${styles[`color${i % 4}`]}`}
                            key={i}
                            onClick={() => handleSearch(tag)}>
                            {tag}
                        </div>
                    ))}
                </div>
            </div>
        </>

    );
}

export default JobList;