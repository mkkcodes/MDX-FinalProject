import styles from './applicantlist.module.scss'
import { useState } from 'react'

const ApplicantList = ({ job, handleClickApplicant }) => {
    return (
        <>
            {job.applicants && (
                <>
                    <h2>Applicants</h2>
                    {job.applicants
                        .sort((a, b) => b.rewardPoints - a.rewardPoints)
                        .map((applicant, index) => (
                            <div
                                key={index}
                                onClick={() => handleClickApplicant(applicant)}
                                className={styles.applicantList}
                            >
                                <div>{applicant.name}</div>
                                <div>{applicant.email}</div>
                                <div>{applicant.status}</div>
                                <div>{applicant.rewardPoints}</div>
                            </div>
                        ))}
                </>
            )}
        </>
    );
}

export default ApplicantList;