import { useLocation } from 'react-router-dom';
import JobSeekerNavigation from '../components/Navigation/jobseeker';
import RecruiterNavigation from '../components/Navigation/recruiter';
import styles from './viewprofile.module.scss';

const ViewProfile = () => {
    const location = useLocation();

    if (location.pathname.includes('jobseeker/recruiter/')) {
        const recruiter = location.state.recruiter;
        return (
            <>
                <JobSeekerNavigation />
                <div className="container">
                    <h1>Recruiter Profile</h1>
                    <div className={styles.profile}>
                        <img src={recruiter.image} alt="profile" className={styles.image} />
                        <div className="flex justify-center mt-2">
                            <h1>{recruiter.name}</h1>
                        </div>
                        <div className={styles.info}>
                            <div className={styles.infoItems}>
                                <p>Location</p>
                                <p> {recruiter.location}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </>
        )
    } else {
        const jobseeker = location.state.jobseeker;
        return (
            <>
                <RecruiterNavigation />
                <div className="container">
                    <h1>Jobseeker Profile</h1>
                    <div className={styles.profile}>
                        <div className="flex justify-center mt-2">
                            <h1>{jobseeker.name}</h1>
                        </div>
                        <div className={styles.info}>
                            <div className={styles.infoItems}>
                                <p>Email</p>
                                <p> {jobseeker.email}</p>
                            </div>
                            <div className={styles.infoItems}>
                                <p>Phone </p>
                                <p> {jobseeker.phone}</p>
                            </div>
                            <div className={styles.infoItems}>
                                <p>Skills </p>
                                <p> {jobseeker.skills.join(", ")}</p>
                            </div>
                            <div className={styles.infoItems}>
                                <p>Resume</p>
                                <a href={jobseeker.resumeFile}>{jobseeker.resumeName}</a>
                            </div>
                            <div className={styles.infoItems}>
                                <p>Reward Points</p>
                                <p>{jobseeker.rewardPoints}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </>
        );
    }
}

export default ViewProfile;
