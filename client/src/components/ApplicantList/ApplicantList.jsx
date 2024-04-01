import { useForm } from 'react-hook-form'
import axios from 'axios'
import { useState } from 'react'

const ApplicantList = ({ job, handleClickApplicant }) => {
    const { register, handleSubmit, formState: { errors } } = useForm()
    const [editIndex, setEditIndex] = useState(null);
    const [jobData, setJobData] = useState(job)


    return (
        <>
            {jobData.applicants && (
                <>
                    <h2>Applicants</h2>
                    {jobData.applicants.map((applicant, index) => (
                        <div key={index} onClick={() => handleClickApplicant(applicant)}>
                            <div>{applicant.name}</div>
                            <div>{applicant.email}</div>
                            <div>{applicant.status}</div>
                        </div>
                    ))}
                </>
            )}
        </>
    );
}

export default ApplicantList;