import { useForm } from 'react-hook-form'
import axios from 'axios'
import { useState } from 'react'

const ApplicantList = ({ job, setJob }) => {
    const { register, handleSubmit, formState: { errors } } = useForm()
    const [editIndex, setEditIndex] = useState(null);
    const [jobData, setJobData] = useState(job)

    const updateStatus = async (data) => {
        await axios.put('http://localhost:5000/jobs/status/' + jobData._id, {
            applicantID: data.applicantID,
            status: data.status
        }).then((res) => {
            setJobData(res.data)
            setEditIndex(null)
        }).catch((error) => {
            console.log(error)
        })
        console.log(data)
    }
    return (
        <>
            {jobData.applicants && (
                <>
                    <h2>Applicants</h2>
                    {jobData.applicants.map((applicant, index) => (
                        <div key={index}>
                            <div>{applicant.name}</div>
                            <div>{applicant.email}</div>
                            {editIndex === index ? (
                                <form onSubmit={handleSubmit(updateStatus)}>
                                    <input type="hidden" name="applicantID" value={applicant.applicantID} {...register("applicantID")} />
                                    <select {...register("status")} defaultValue={applicant.status}>
                                        <option value="Applied">Applied</option>
                                        <option value="Reviewed">Reviewed</option>
                                        <option value="Shortlisted">Shortlisted</option>
                                        <option value="Rejected">Rejected</option>
                                    </select>
                                    <button type="submit">Update</button>
                                </form>
                            ) : (
                                <div>{applicant.status}</div>
                            )}
                            <button onClick={() => setEditIndex(index)}>Edit</button>
                            {editIndex === index && <button onClick={() => setEditIndex(null)}>Cancel</button>}
                        </div>
                    ))}
                </>
            )}
        </>
    );
}

export default ApplicantList;