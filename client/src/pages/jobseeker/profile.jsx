import { useAuth } from "../../hooks/useAuth";
import useFetch from "../../hooks/useFetch";
import Navigation from "../../components/Navigation/jobseeker";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useEffect, useState } from "react";


const Profile = () => {
    const { user } = useAuth()
    const { data, loading, error } = useFetch(`http://localhost:5000/users/${user}`)
    const { register, handleSubmit, formState: { errors }, reset } = useForm()
    const [userData, setUserData] = useState({})

    useEffect(() => {
        if (data) {
            setUserData(data)
        }
    }, [data])


    const uploadResume = async (data) => {
        const formData = new FormData()
        formData.append('resume', data.resume[0])
        await axios.post(`http://localhost:5000/users/${user}/resume`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        }).then((res) => {
            setUserData(res.data)
            reset({ resume: '' })
        }).catch((error) => {
            console.error(error)
        })
    }

    const deleteResume = async (resumeId) => {
        await axios.delete(`http://localhost:5000/users/${user}/resume/${resumeId}`)
            .then((res) => {
                setUserData(res.data)
            }).catch((error) => {
                console.error(error)
            })
    }
    return (
        <>
            <Navigation />
            {loading && <p>Loading...</p>}
            {error && <p>Error: {error.message}</p>}
            {userData && (
                <div>
                    <h1>{userData.name}</h1>
                    <p>{userData.email}</p>
                    <p>{userData.location}</p>
                    <p>{userData.description}</p>
                    <img src={userData.image} alt={userData.name} />
                    {userData.resumes && userData.resumes.map((resume, index) => (
                        <div key={index}>
                            <a href={resume.resumeFile}>{resume.resumeName}</a>
                            <button onClick={() => deleteResume(resume._id)}>Delete</button>
                        </div>
                    ))}
                    <form onSubmit={handleSubmit(uploadResume)}>
                        <label htmlFor="resume">Resume</label>
                        <input type="file" name="resume" id="resume" {...register("resume", { required: true })} />
                        {errors.resume?.type === "required" && <p>Resume is required</p>}
                        <button type="submit">Submit</button>
                    </form>
                </div>
            )}
        </>
    );
}

export default Profile;