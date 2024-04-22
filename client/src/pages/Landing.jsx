import React from "react"
import { Link } from "react-router-dom";
import styles from './landing.module.scss'

const Landing = () => {
    return (
        <>
            <div className={styles.landing}>
                <h1>Quest Code</h1>
                <p>Unlock your career potential with every challenge on Quest Code</p>
                <h2>Choose your account type</h2>

                <div className={styles.accountType}>
                    <Link to="/jobseeker/login">Jobseeker</Link>
                    <Link to="/recruiter/login">Recruiter</Link>
                </div>

            </div>
            <div className={styles.landing}>
                <h1>How it works</h1>
                <p>Jobseekers complete challenges to earn points. Recruiters can view jobseeker profiles and offer interviews to those with the highest scores.</p>
            </div>

        </>
    );
}

export default Landing;