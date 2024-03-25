import { useLocation, useNavigate } from "react-router-dom";
import parse from 'html-react-parser'
import { useAuth } from "../../hooks/useAuth";
import useFetch from "../../hooks/useFetch";
import { useForm } from "react-hook-form"
import axios from "axios";

const JobDetails = () => {
    const location = useLocation()
    const navigate = useNavigate()
    const job = location.state.job
    const { register, handleSubmit, formState: { errors } } = useForm()
    const { user } = useAuth()
    const { data, loading, error } = useFetch('http://localhost:5000/users/' + user)
    let hasApplied = false
    if (data) {
        hasApplied = job.applicants.some(applicant => applicant.applicantID === data._id);
    }


    const applyJob = async (data) => {
        await axios.put('http://localhost:5000/jobs/application/' + job._id, data)
            .then(() => {
                navigate('/jobseeker')
            }).catch((error) => {
                console.log(error)
            })
    }
    return (
        <>
            <div>{job.title}</div>
            <div>{job.recruiter.name}</div>
            <div>{parse(job.description)}</div>
            <div>{job.location}</div>
            {job.tags.map((tag, index) => (
                <div key={index}>{tag}</div>
            ))}
            {job.salary && <div>{job.salary}</div>}
            {loading && <p>Loading...</p>}
            {error && <p>Error: {error.message}</p>}
            {data && (
                <>
                    {hasApplied ? <div>Already applied</div> :
                        <form onSubmit={handleSubmit(applyJob)}>
                            <input type="hidden" name="applicantID" value={data._id} {...register("applicantID")} />
                            <div>{data.name}</div>
                            <input type="hidden" name="name" value={data.name}  {...register("name")} />

                            <div>{data.email}</div>
                            <input type="hidden" name="email" value={data.email} {...register("email")} />

                            <input type="hidden" name="status" value="Applied" {...register("status")} />

                            <textarea name="coverLetter" id="coverLetter" cols="30" rows="10" {...register("coverLetter")}></textarea>
                            {data.resumes.map((resume, index) => (
                                //TODO add onClick to redirect to PDF view
                                <div>
                                    <input type="radio" name="resume" value={data.resumeFile} {...register("resume", { required: true })} />
                                    <div>{resume.resumeName}</div>
                                    {errors.resume?.type === 'required' && <p>Resume is required</p>}
                                </div>

                            ))}
                            <button type="submit">Apply</button> : <div>Resume submitted</div>

                        </form>

                    }
                </>
            )}
        </>
    );
}

export default JobDetails;