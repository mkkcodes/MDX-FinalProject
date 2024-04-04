import { useAuth } from "../../hooks/useAuth";
import useFetch from "../../hooks/useFetch";
import Navigation from "../../components/Navigation/jobseeker";
import { useFieldArray, useForm } from "react-hook-form";
import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { UserContext } from "../../context/userContext";
import Notifications from "../../components/Notifications/Notifications";

const Profile = () => {
    const { user } = useAuth()
    const { userData, setUserData } = useContext(UserContext)
    const { register: register1, handleSubmit: handleSubmit1, control, formState: { errors: errors1 }, reset } = useForm()
    const { register: register2, handleSubmit: handleSubmit2, formState: { errors: errors2 }, reset: reset2 } = useForm()
    const { register: register3, handleSubmit: handleSubmit3, formState: { errors: errors3 } } = useForm()
    const [isEdit, setIsEdit] = useState(false)
    const [formImage, setFormImage] = useState(null)
    const { fields, append, remove } = useFieldArray({
        control,
        name: "skills"
    });

    useEffect(() => {
        if (userData) {
            setFormImage(userData.image)
            reset({
                skills: userData.skills
            })
        }
    }, [userData])


    const uploadResume = async (data) => {
        const formData = new FormData()
        formData.append('resume', data.resume[0])
        await axios.post(`http://localhost:5000/users/${user}/resume`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        }).then((res) => {
            setUserData(res.data)
            reset2({ resume: '' })
            setIsEdit(false)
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

    const updateUser = async (data) => {
        await axios.put(`http://localhost:5000/users/${user}`, data)
            .then((res) => {
                setUserData(res.data)
                setIsEdit(false)
            }).catch((error) => {
                console.error(error)
            })
    }

    const updateProfileImage = async (data) => {
        const formData = new FormData()
        formData.append('image', data.image[0])
        await axios.put(`http://localhost:5000/users/image/${user}`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        }).then((res) => {
            setUserData(res.data)
            setIsEdit(false)
        }).catch((error) => {
            console.error(error)
        })
    }
    return (
        <>
            <Navigation />
            {userData && (
                <div>
                    {isEdit ? (
                        <>
                            <button onClick={() => { setIsEdit(false); setFormImage(userData.image) }}>Cancel</button>
                            {/* Update normal information */}
                            <form onSubmit={handleSubmit1(updateUser)}>
                                <div>
                                    <label htmlFor="name">Name</label>
                                    <input type="text" name="name" id="name" defaultValue={userData.name} {...register1("name", { required: true })} />
                                </div>
                                <div>
                                    <p>{userData.email}</p>
                                </div>
                                <div>
                                    <label htmlFor="phone">Phone</label>
                                    <input type="number" name="phone" id="phone" defaultValue={userData.phone} {...register1("phone")} />
                                </div>
                                <div>
                                    <label htmlFor="skills">Skills</label>
                                    {fields.map((item, index) => (
                                        <div key={item.id}>
                                            <input type="text" {...register1(`skills.${index}`, { required: true })} />
                                            <button type="button" onClick={() => remove(index)}>Remove</button>
                                        </div>
                                    ))}
                                    <button type="button" onClick={() => append('')}>Add Skill</button>
                                </div>
                                <button type="submit">Submit</button>
                            </form>
                            {/* Upload new resume */}
                            <form onSubmit={handleSubmit2(uploadResume)}>
                                <input type="file" name="resume" id="resume" {...register2("resume", { required: true })} />
                                {errors2.resume?.type === "required" && <p>Resume is required</p>}
                                <button type="submit">Submit</button>
                            </form>
                        </>
                    ) : (
                        <>
                            <button onClick={() => setIsEdit(true)}>Edit</button>
                            <p>Name: {userData.name}</p>
                            <p>Email : {userData.email}</p>
                            <p>Phone: {userData.phone}</p>
                            <p>Skills: {userData.skills?.length > 0 ? userData.skills.join(", ") : userData.skills}</p>
                        </>
                    )}
                    <p>Reward points: {userData.rewardPoints}</p>
                    <p>Token points: {userData.tokenPoints}</p>
                    <form onSubmit={handleSubmit3(updateProfileImage)}>
                        <img src={formImage} alt={userData.name} />
                        {isEdit &&
                            <>
                                <input type="file" name="image" id="image" {...register3("image", { required: true })} onChange={(e) => setFormImage(URL.createObjectURL(e.target.files[0]))} />
                                {errors3.image?.type === "required" && <p>Image is required</p>}
                                <button type="submit">Upload</button>
                            </>
                        }

                    </form>
                    {userData.resumes && userData.resumes.map((resume, index) => (
                        <div key={index}>
                            <a href={resume.resumeFile}>{resume.resumeName}</a>
                            {isEdit &&
                                <button onClick={() => deleteResume(resume._id)}>Delete</button>
                            }
                        </div>
                    ))}
                    {userData.badges && userData.badges.map((badge, index) => (
                        <div key={index}>
                            <img src={badge.icon} alt={badge.name} />
                            <p>{badge.name}</p>
                            <p>{badge.description}</p>
                            <p>{badge.dateEarned}</p>
                        </div>
                    ))}
                    {userData.challenges && userData.challenges.map((challenge, index) => (
                        <div key={index}>
                            <p>{challenge.name}</p>
                            <p>{challenge.description}</p>
                            <p>{challenge.progressStatus}</p>
                            <p>{challenge.completionDate}</p>
                            <img src={challenge.rewardBadgeID.icon} alt={challenge.rewardBadgeID.name} />
                        </div>
                    ))}
                    {userData.notifications && <Notifications notifications={userData.notifications} />}
                </div>
            )}
        </>
    );
}


export default Profile;