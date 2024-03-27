import { useForm } from 'react-hook-form'

const ApplicantList = ({ job }) => {
    const { register, handleSubmit, formState: { errors } } = useForm()
    return (
        <>
            {job.applicants && (
                <>
                    <h2>Applicants</h2>
                    {job.applicants.map((applicant, index) => (
                        <form key={index}>
                            <h5>{applicant.name}</h5>
                            <div>{applicant.email}</div>
                            <label htmlFor="status">Status</label>
                            <select name="status" id="status" {...register("status")}>
                                <option value="Applied">Applied</option>
                                <option value="Reviewed">Reviewed</option>
                                <option value="Shortlisted">Shortlisted</option>
                                <option value="Rejected">Rejected</option>
                            </select>
                            <div>{applicant.coverLetter}</div>
                            <a href={applicant.resumeFile}>{applicant.resumeName}</a>
                        </form>
                    ))}
                </>
            )}
        </>
    );
}

export default ApplicantList;