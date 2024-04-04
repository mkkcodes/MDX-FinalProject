import { useEffect, useState } from "react";
import Navigation from "../../components/Navigation/recruiter";
import { useAuth } from "../../hooks/useAuth";
import useFetch from "../../hooks/useFetch";
import { useForm } from "react-hook-form";
import axios from "axios";

const RecruiterProfile = () => {
    const { user } = useAuth()
    const { data, loading, error } = useFetch(`http://localhost:5000/recruiters/${user}`)
    const [recruiterData, setRecruiterData] = useState()
    const { register, handleSubmit, formState: { errors }, reset } = useForm()
    const { register: register1, handleSubmit: handleSubmit1, formState: { errors: error1 }, reset: reset1 } = useForm()
    const [isEdit, setIsEdit] = useState(false)
    const [recruiterImage, setRecruiterImage] = useState(null)
    useEffect(() => {
        if (data) {
            setRecruiterData(data)
            setRecruiterImage(data.image)
        }
    }, [data])

    const editRecruiter = async (data) => {
        await axios.put(`http://localhost:5000/recruiters/${user}`, data)
            .then((res) => {
                setRecruiterData(res.data)
                setIsEdit(false)
            }).catch((error) => {
                console.error(error)
            })
    }

    const changeImage = async (data) => {
        const formData = new FormData()
        formData.append('image', data.image[0])
        await axios.put(`http://localhost:5000/recruiters/image/${user}`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        }).then((res) => {
            setRecruiterData(res.data)
            setIsEdit(false)
            reset1({ image: '' })
        }).catch((error) => {
            console.error(error)
        })
    }
    return (
        <>
            <Navigation />
            {loading && <h1>Loading...</h1>}
            {error && <h1>Error</h1>}
            {recruiterData && (
                <div>
                    {isEdit ? (
                        <>
                            <form onSubmit={handleSubmit1(changeImage)}>
                                <img src={recruiterImage} alt="profile" />
                                <input type="file" {...register1('image', { required: true })} onChange={(e) => setRecruiterImage(URL.createObjectURL(e.target.files[0]))} />
                                {error1.image?.type === "required" && <p>Image is required</p>}
                                <button type="submit">Save</button>
                            </form>
                            <form onSubmit={handleSubmit(editRecruiter)}>
                                <div>
                                    <label htmlFor="name">Name</label>
                                    <input type="text" id="name" {...register('name')} defaultValue={recruiterData.name} />
                                </div>
                                <div>
                                    <label htmlFor="email">Email</label>
                                    <input type="email" id="email" {...register('email')} defaultValue={recruiterData.email} />
                                </div>
                                <div>
                                    <label htmlFor="phone">Phone</label>
                                    <input type="number" id="phone" {...register('phone')} defaultValue={recruiterData.phone} />
                                </div>
                                <div>
                                    <label htmlFor="location">Location</label>
                                    <input type="text" id="location" {...register('location')} defaultValue={recruiterData.location} />
                                </div>
                                <div>
                                    <label htmlFor="description">Description</label>
                                    <textarea id="description" {...register('description')} defaultValue={recruiterData.description}></textarea>
                                </div>

                                <button type="submit">Save</button>
                            </form>
                            <button onClick={() => { setIsEdit(false); setRecruiterImage(recruiterData.image) }}>Cancel</button>
                        </>
                    ) : (
                        <div>
                            <img src={recruiterData.image} alt="profile" />
                            <h1>Name: {recruiterData.name}</h1>
                            <p>Email: {recruiterData.email}</p>
                            <p>Phone: {recruiterData.phone}</p>
                            <p>Location: {recruiterData.location}</p>
                            <p>Description: {recruiterData.description}</p>
                            <button onClick={() => setIsEdit(true)}>Edit</button>
                        </div>
                    )
                    }
                </div>
            )}
        </>
    );
}

export default RecruiterProfile;