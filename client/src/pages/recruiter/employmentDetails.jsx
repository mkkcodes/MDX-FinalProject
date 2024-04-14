import { useLocation } from "react-router-dom";
import { useForm, Controller, useFieldArray } from "react-hook-form"
import ReactQuill from 'react-quill'
import 'react-quill/dist/quill.snow.css'
import axios from "axios"
import { useNavigate } from "react-router-dom"
import ApplicantList from "../../components/ApplicantList/ApplicantList";
import { useContext, useEffect, useState } from "react";
import parse from 'html-react-parser'
import { JobContext } from "../../context/jobContext";
import ApplicantDetails from "../../components/ApplicantDetails/ApplicantDetails";
import Navigation from "../../components/Navigation/recruiter"
import styles from './recruiter.module.scss'

const EmploymentDetails = () => {
    const [isEdit, setIsEdit] = useState(false)
    const [applicantEdit, setApplicantEdit] = useState(false)
    const { register, handleSubmit, control, formState: { errors }, reset } = useForm()

    const location = useLocation()
    const [job, setJob] = useState()
    const [applicantDetails, setApplicantDetails] = useState()

    const jobID = location.state.job._id
    useEffect(() => {
        const fetchJob = async () => {
            await axios.get('http://localhost:5000/jobs/' + jobID)
                .then((response) => {
                    setJob(response.data)
                    reset({
                        title: response.data.title,
                        description: response.data.description,
                        location: response.data.location,
                        salary: response.data.salary,
                        tags: response.data.tags,
                        rewardPoints: response.data.rewardPoints,
                    })
                }).catch((error) => {
                    console.log(error)
                })
        }
        fetchJob()
    }, [jobID, reset])
    const { fields, append, remove } = useFieldArray({
        control,
        name: "tags"
    });
    let modules = {
        toolbar: [
            [{ size: ["small", false, "large", "huge"] }],
            ["bold"],
            [{ list: "ordered" }, { list: "bullet" }],
        ]
    }
    let formats = ["size", "bold", "list"]

    const navigate = useNavigate()

    const editJob = async (data) => {
        await axios.put('http://localhost:5000/jobs/' + job._id, data)
            .then((res) => {
                console.log(res.data)
                setIsEdit(false)
                setJob(res.data)
            }).catch((error) => {
                console.log(error)
            })
    }

    const handleClickApplicant = (applicant) => {
        setApplicantDetails(applicant)
        setApplicantEdit(true)
    }
    return (
        <>
            <Navigation />
            {job && (
                <div className="container">
                    <h1>Employment Details</h1>
                    {isEdit ?
                        <form onSubmit={handleSubmit(editJob)}>
                            <div className="form-group">
                                <label htmlFor="title">Job Title</label>
                                <input type="text" name="title" id="title" {...register("title")} />
                                {errors.title && <p>{errors.title.message}</p>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="description">Job Description</label>
                                <Controller
                                    name="description"
                                    control={control}
                                    defaultValue={job.description}
                                    render={({ field }) => <ReactQuill theme="snow" modules={modules} formats={formats} {...field} />}
                                />
                                {errors.description && <p>{errors.description.message}</p>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="location">Location</label>
                                <input type="text" name="location" id="location" defaultValue={job.location} {...register("location")} />
                                {errors.location && <p>{errors.location.message}</p>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="salary">Salary</label>
                                <input type="text" name="salary" id="salary" {...register("salary")} />
                                {errors.salary && <p>{errors.salary.message}</p>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="tags">Tags</label>
                                {fields.map((item, index) => (
                                    <div key={item.id}>
                                        <input type="text" defaultValue={item} {...register(`tags.${index}`, { required: true })} />
                                        <button type="button" onClick={() => remove(index)}>Remove</button>
                                    </div>
                                ))}
                                <div>
                                    <button type="button" onClick={() => append("")} className="mt-2">Add Tag</button>
                                </div>
                                {errors.tags && <p>At least one tag is required</p>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="rewardPoints">Reward Points</label>
                                <input type="number" name="rewardPoints" {...register("rewardPoints")} />
                            </div>
                            <div className="flex gap-small">
                                <label htmlFor="appliable">Appliable</label>
                                <input type="checkbox" name="appliable" id="appliable" defaultChecked={job.appliable} {...register("appliable")} />
                            </div>
                            <button type="submit" className="btn-submit mb-1 mt-2">Submit</button>

                            <button onClick={() => setIsEdit(false)}>Cancel</button>
                        </form> :
                        <div className="flex gap-2 flex-wrap">
                            <div className={styles.jobInfo}>
                                <h2>{job.title}</h2>
                                <h3>Job Description</h3>
                                <div> {parse(job.description)}</div>
                                <p>Location: {job.location}</p>
                                <p>Salary: {job.salary}</p>
                                <p>Tags: {job.tags.join(", ")}</p>
                                <p>Reward Points: {job.rewardPoints}</p>
                                <p>Appliable: {job.appliable ? "Yes" : "No"}</p>
                                <button onClick={() => setIsEdit(true)} className="btn-submit mt-2">Edit</button>
                            </div>
                            <div className={styles.applicant}>
                                {applicantDetails && applicantEdit && (
                                    <ApplicantDetails
                                        jobID={job._id}
                                        applicantDetails={applicantDetails}
                                        setJob={setJob}
                                        applicantEdit={applicantEdit}
                                        setApplicantEdit={setApplicantEdit} />
                                )}
                                <ApplicantList job={job} handleClickApplicant={handleClickApplicant} />
                            </div>
                        </div>
                    }

                </div>
            )}
        </>
    );
}

export default EmploymentDetails;