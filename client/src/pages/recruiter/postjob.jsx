import { useForm, Controller, useFieldArray } from 'react-hook-form';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { useAuth } from '../../hooks/useAuth';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Navigation from '../../components/Navigation/recruiter';
const PostJob = () => {
    let modules = {
        toolbar: [
            [{ size: ["small", false, "large", "huge"] }],
            ["bold"],
            [{ list: "ordered" }, { list: "bullet" }],
        ]
    }
    let formats = ["size", "bold", "list"]

    const { register, handleSubmit, control, formState: { errors } } = useForm();
    const { fields, append, remove } = useFieldArray({
        control,
        name: "tags"
    });
    // const watchAllFields = watch();
    // console.log(watchAllFields.tags)

    const { user } = useAuth()

    const navigate = useNavigate()

    const onSubmit = async (data) => {
        await axios.post('http://localhost:8000/jobs', {
            title: data.title,
            description: data.description,
            recruiterID: data.recruiterId,
            location: data.location,
            tags: data.tags,
            rewardPoints: data.rewardPoints,
            salary: data.salary
        },
            { withCredentials: true })
            .then(() => {
                navigate('/recruiter/my-jobs')
            }).catch((error) => {
                console.log(error)
            })
    }
    return (
        <>
            <Navigation />
            <div className="container">
                <h1>Post Job</h1>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="form-group">
                        <label htmlFor="title">Job Title</label>
                        <input type="text" name="title" {...register("title", { required: true })} />
                        {errors['title']?.type === 'required' && <p className="error">Job Title is required</p>}
                    </div>
                    <div className="form-group">
                        <label htmlFor="description">Job Description</label>
                        <Controller
                            name="description"
                            control={control}
                            defaultValue=""
                            render={({ field }) => <ReactQuill theme="snow" modules={modules} formats={formats} {...field} />}
                        />
                        {errors.description && <p>{errors.description.message}</p>}
                    </div>
                    <div>
                        <input type="hidden" name="recruiterId" value={user} {...register("recruiterId")} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="location">Location</label>
                        <input type="text" name="location" {...register("location", { required: true })} />
                        {errors.location?.type === 'required' && <p>Location is required</p>}
                    </div>
                    <div className="form-group">
                        <label htmlFor="tags">Tags</label>
                        {fields.map((item, index) => (
                            <div key={item.id}>
                                <input type="text" {...register(`tags.${index}`, { required: true })} />
                                <button type="button" onClick={() => remove(index)}>Remove</button>
                            </div>
                        ))}
                        <div>
                            <button type="button" onClick={() => append("")}>Add Tag</button>
                        </div>
                        {errors.tags && <p>At least one tag is required</p>}
                    </div>
                    <div className="form-group">
                        <label htmlFor="rewardPoints">Reward Points</label>
                        <input type="text" name="rewardPoints" {...register("rewardPoints")} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="salary">Salary</label>
                        <input type="text" name="salary" {...register("salary", { required: true })} />
                        {errors.salary?.type === 'required' && <p>Salary is required</p>}
                    </div>
                    <button type="submit" className="btn-submit">Submit</button>
                </form>
            </div>
        </>
    );
}

export default PostJob;