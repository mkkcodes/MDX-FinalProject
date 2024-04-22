import { useEffect, useState } from "react";
import Navigation from "../../components/Navigation/recruiter";
import { useAuth } from "../../hooks/useAuth";
import useFetch from "../../hooks/useFetch";
import { useForm } from "react-hook-form";
import axios from "axios";
import styles from './recruiter.module.scss';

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
                <div className={styles.profile}>
                    <h1>Profile</h1>
                    {isEdit ? (
                        <div className={styles.forms}>
                            <form onSubmit={handleSubmit1(changeImage)}>
                                <img className={styles.formImage} src={recruiterImage} alt="profile" />
                                <input
                                    type="file"
                                    {...register1('image', { required: true })}
                                    onChange={(e) => setRecruiterImage(URL.createObjectURL(e.target.files[0]))}
                                    id="profile"
                                    className="mt-2" />
                                {error1.image?.type === "required" && <p>Image is required</p>}
                                <button type="submit" className="btn-submit mt-2">Save</button>
                                <button onClick={() => { setIsEdit(false); setRecruiterImage(recruiterData.image) }} className="mt-2">Cancel</button>

                            </form>
                            <form onSubmit={handleSubmit(editRecruiter)} className="mt-2">
                                <div className="form-group">
                                    <label htmlFor="name">Name</label>
                                    <input type="text" id="name" {...register('name')} defaultValue={recruiterData.name} />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="email">Email</label>
                                    <input type="email" id="email" {...register('email')} defaultValue={recruiterData.email} />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="phone">Phone</label>
                                    <input type="number" id="phone" {...register('phone')} defaultValue={recruiterData.phone} />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="location">Location</label>
                                    <input type="text" id="location" {...register('location')} defaultValue={recruiterData.location} />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="description">Description</label>
                                    <textarea id="description" {...register('description')} defaultValue={recruiterData.description}></textarea>
                                </div>

                                <button type="submit" className="btn-submit">Save</button>
                                <button onClick={() => { setIsEdit(false); setRecruiterImage(recruiterData.image) }} className="mt-2">Cancel</button>
                            </form>
                        </div>
                    ) : (
                        <div className="flex-column items-center">
                            <div className={styles.imageContainer}>
                                <img src={recruiterData.image} alt="profile" className={styles.image} />
                            </div>
                            <div className="flex justify-center mt-5">
                                <h1>{recruiterData.name}</h1>
                            </div>
                            <div className={styles.info}>
                                <div className={styles.infoItems}>
                                    <p>Email</p>
                                    <p> {recruiterData.email}</p>
                                </div>
                                <div className={styles.infoItems}>
                                    <p>Phone </p>
                                    <p> {recruiterData.phone}</p>
                                </div>
                                <div className={styles.infoItems}>
                                    <p>Location </p>
                                    <p> {recruiterData.location}</p>
                                </div>
                                <div className={styles.infoItems}>
                                    <p>Description</p>
                                    <p>{recruiterData.description}</p>
                                </div>
                                <button className="btn-submit mt-2" onClick={() => setIsEdit(true)}>Edit</button>
                            </div>

                        </div>
                    )
                    }
                </div >

            )}
        </>
    );
}

export default RecruiterProfile;