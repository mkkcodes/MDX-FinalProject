import axios from "axios"
import { useState } from "react"
import { useForm } from "react-hook-form"

const ApplicantDetails = ({ jobID, applicantDetails, setApplicantDetails, applicantEdit, setApplicantEdit }) => {
    const { register, handleSubmit, formState: { errors }, reset } = useForm()

    const updateStatus = async (data) => {
        await axios.put('http://localhost:5000/jobs/status/' + jobID, {
            applicantID: data.applicantID,
            status: data.status,
            message: data.message
        }).then((res) => {
            setApplicantDetails(res.data)
            setApplicantEdit(false)
        }).catch((error) => {
            console.log(error)
        })
    }

    const handleEdit = () => {
        setApplicantEdit(true)
        reset({
            applicantID: applicantDetails.applicantID,
            status: applicantDetails.status,
            message: applicantDetails.message
        })
    }
    return (
        <>
            <h1>Applicant Details</h1>
            <form onSubmit={handleSubmit(updateStatus)}>
                <div>Name: {applicantDetails.name}</div>
                <div>Email: {applicantDetails.email}</div>
                <div>Phone: {applicantDetails.phone}</div>
                <div>Skills: {applicantDetails.skills?.length > 0 ? applicantDetails.skills.join(",") : applicantDetails.skills}</div>
                <div>CoverLetter: {applicantDetails.coverLetter}</div>
                <a href={applicantDetails.resumeFile}>{applicantDetails.resumeName}</a>
                {applicantEdit ? (
                    <>
                        <input type="hidden" {...register("applicantID")} value={applicantDetails.applicantID} />
                        <label htmlFor="status">Status</label>
                        <select {...register("status")} defaultValue={applicantDetails.status}>
                            <option value="Applied">Applied</option>
                            <option value="Reviewed">Reviewed</option>
                            <option value="Shortlisted">Shortlisted</option>
                            <option value="Rejected">Rejected</option>
                        </select>
                        <label htmlFor="message">Message</label>
                        <textarea id="message" defaultValue={applicantDetails.message} {...register("message", { required: true })}></textarea>
                        {errors.message && <p>{errors.message.message}</p>}
                        <button type="submit">Update</button>
                        <button onClick={() => setApplicantEdit(false)}>Cancel</button>
                    </>
                ) : (
                    <>
                        <div>Status: {applicantDetails.status}</div>
                        <button onClick={handleEdit}>Edit</button>
                    </>
                )}
            </form>
        </>
    );
}

export default ApplicantDetails;