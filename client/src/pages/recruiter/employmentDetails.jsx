import { useLocation } from "react-router-dom";
import { useForm, Controller, useFieldArray } from "react-hook-form"
import ReactQuill from 'react-quill'
import 'react-quill/dist/quill.snow.css'
import axios from "axios"
import { useNavigate } from "react-router-dom"
import ApplicantList from "../../components/ApplicantList/ApplicantList";

const EmploymentDetails = () => {
    const location = useLocation()
    const job = location.state.job
    const { register, handleSubmit, control, formState: { errors } } = useForm({
        defaultValues: {
            title: job.title,
            description: job.description,
            location: job.location,
            salary: job.salary,
            tags: job.tags
        }
    })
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
            .then(() => {
                navigate('/recruiter/my-jobs')
            }).catch((error) => {
                console.log(error)
            })
    }
    return (
        <>
            <h1>Employment Details</h1>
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
                <button type="submit">Edit</button>
            </form>

            <ApplicantList job={job} />
        </>
    );
}

export default EmploymentDetails;