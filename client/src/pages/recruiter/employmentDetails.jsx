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

const EmploymentDetails = () => {
    const [isEdit, setIsEdit] = useState(false)
    const [applicantEdit, setApplicantEdit] = useState(false)
    const { register, handleSubmit, control, formState: { errors }, reset } = useForm()

    const location = useLocation()
    const [job, setJob] = useState()
    const [applicantDetails, setApplicantDetails] = useState(null)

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
                        tags: response.data.tags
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
        setApplicantEdit(false)
    }
    return (
        <>
            {job && (
                <>
                    <h1>Employment Details</h1>
                    {isEdit ?
                        <form onSubmit={handleSubmit(editJob)}>
                            <div>
                                <label htmlFor="title">Job Title</label>
                                <input type="text" name="title" id="title" {...register("title")} />
                                {errors.title && <p>{errors.title.message}</p>}
                            </div>
                            <div>
                                <label htmlFor="description">Job Description</label>
                                <Controller
                                    name="description"
                                    control={control}
                                    defaultValue={job.description}
                                    render={({ field }) => <ReactQuill theme="snow" modules={modules} formats={formats} {...field} />}
                                />
                                {errors.description && <p>{errors.description.message}</p>}
                            </div>
                            <div>
                                <label htmlFor="location">Location</label>
                                <input type="text" name="location" id="location" defaultValue={job.location} {...register("location")} />
                                {errors.location && <p>{errors.location.message}</p>}
                            </div>
                            <div>
                                <label htmlFor="salary">Salary</label>
                                <input type="text" name="salary" id="salary" {...register("salary")} />
                                {errors.salary && <p>{errors.salary.message}</p>}
                            </div>
                            <div>
                                <label htmlFor="tags">Tags</label>
                                {fields.map((item, index) => (
                                    <div key={item.id}>
                                        <input type="text" defaultValue={item} {...register(`tags.${index}`, { required: true })} />
                                        <button type="button" onClick={() => remove(index)}>Remove</button>
                                    </div>
                                ))}
                                <button type="button" onClick={() => append("")}>Add Tag</button>
                                {errors.tags && <p>At least one tag is required</p>}
                            </div>
                            <div>
                                <label htmlFor="appliable">Appliable</label>
                                <input type="checkbox" name="appliable" id="appliable" defaultChecked={job.appliable} {...register("appliable")} />
                            </div>
                            <button onClick={() => setIsEdit(false)}>Cancel</button>
                            <button type="submit">Submit</button>
                        </form> :
                        <div>
                            <p>Job Title: {job.title}</p>
                            <div>Job Description: {parse(job.description)}</div>
                            <p>Location: {job.location}</p>
                            <p>Salary: {job.salary}</p>
                            <p>Tags: {job.tags.join(", ")}</p>
                            <p>Appliable: {job.appliable ? "Yes" : "No"}</p>
                            <button onClick={() => setIsEdit(true)}>Edit</button>
                        </div>
                    }
                    <ApplicantList job={job} handleClickApplicant={handleClickApplicant} />

                    {applicantDetails && (
                        <ApplicantDetails
                            jobID={job._id}
                            applicantDetails={applicantDetails}
                            setApplicantDetails={setApplicantDetails}
                            applicantEdit={applicantEdit}
                            setApplicantEdit={setApplicantEdit} />
                    )}
                </>
            )}
        </>
    );
}

export default EmploymentDetails;