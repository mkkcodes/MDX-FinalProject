import { useAuth } from "../../../hooks/useAuth";
import Navigation from "../../../components/Navigation/jobseeker";
import { useFieldArray, useForm } from "react-hook-form";
import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { UserContext } from "../../../context/userContext";
import styles from './profile.module.scss';
import Stats from "../../../components/Stats/Stats";
import { PopupContext } from "../../../context/popupContext";
import { findNewNotifications } from "../../../utils/newNotiFinder";
import FavoriteIcon from '@mui/icons-material/Favorite';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Profile = () => {
    const { user } = useAuth()
    const { userData, setUserData } = useContext(UserContext)
    const { register: register1, handleSubmit: handleSubmit1, control, formState: { errors: errors1 }, reset } = useForm()
    const { register: register2, handleSubmit: handleSubmit2, formState: { errors: errors2 }, reset: reset2 } = useForm()
    const { register: register3, handleSubmit: handleSubmit3, formState: { errors: errors3 } } = useForm()
    const [isEdit, setIsEdit] = useState(false)
    const [formImage, setFormImage] = useState(null)
    const { setNotiData, setIsPopup } = useContext(PopupContext)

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
        await axios.post(`http://localhost:8000/users/${user}/resume`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            },
            withCredentials: true
        }).then((res) => {
            const newNotifications = findNewNotifications(userData.notifications, res.data.notifications);
            setUserData(res.data)
            reset2({ resume: '' })
            setIsEdit(false)
            setNotiData(newNotifications.length > 0 && newNotifications)
            setIsPopup(true)
        }).catch((error) => {
            console.error(error)
        })
    }

    const deleteResume = async (resumeId) => {
        await axios.delete(`http://localhost:8000/users/${user}/resume/${resumeId}`, { withCredentials: true })
            .then((res) => {
                setUserData(res.data)
            }).catch((error) => {
                console.error(error)
            })
    }

    const updateUser = async (data) => {
        await axios.put(`http://localhost:8000/users/${user}`, data, { withCredentials: true })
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
        await axios.put(`http://localhost:8000/users/image/${user}`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            },
            withCredentials: true
        }).then((res) => {
            const newNotifications = findNewNotifications(userData.notifications, res.data.notifications);
            setUserData(res.data)
            setIsEdit(false)
            setNotiData(newNotifications.length > 0 && newNotifications)
            setIsPopup(true)
        }).catch((error) => {
            console.error(error)
        })
    }

    const buyHeart = async () => {
        if (userData.hearts >= 5) {
            return toast.error('You have reached the maximum number of hearts you can buy!', {
                position: "top-right",
                autoClose: 8000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
            });
        }
        if (userData.rewardPoints < 7) {
            return toast.error('You do not have enough reward points to buy hearts!', {
                position: "top-right",
                autoClose: 8000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
            });
        }


        await axios.put(`http://localhost:8000/users/heart/${user}`, {}, { withCredentials: true })
            .then((res) => {
                const newNotifications = findNewNotifications(userData.notifications, res.data.notifications);
                setUserData(res.data)
                setNotiData(newNotifications.length > 0 && newNotifications)
                setIsPopup(true)
            }).catch((error) => {
                console.error(error)
            })
    }
    return (
        <>
            <Navigation />

            {userData && (
                <div className={styles.profile}>
                    <h1>Profile</h1>
                    {isEdit ? (
                        <div className={`${styles.forms} ${styles.formGap}`}>
                            <form onSubmit={handleSubmit3(updateProfileImage)}>
                                <img src={formImage} alt={userData.name} className={styles.formImage} />
                                <input
                                    type="file"
                                    name="image"
                                    id="image" {...register3("image", { required: true })}
                                    onChange={(e) => setFormImage(URL.createObjectURL(e.target.files[0]))} />
                                {errors3.image?.type === "required" && <p>Image is required</p>}
                                <button type="submit" className="btn-submit mt-2">Upload</button>
                                <button onClick={() => { setIsEdit(false); setFormImage(userData.image) }} className="mt-2">Cancel</button>
                            </form>
                            <form onSubmit={handleSubmit1(updateUser)}>
                                <div className="form-group">
                                    <label htmlFor="name">Name</label>
                                    <input type="text" name="name" id="name" defaultValue={userData.name} {...register1("name", { required: true })} />
                                </div>
                                <div className="form-group">
                                    <p>{userData.email}</p>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="phone">Phone</label>
                                    <input type="number" name="phone" id="phone" defaultValue={userData.phone} {...register1("phone")} />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="skills">Skills</label>
                                    {fields.map((item, index) => (
                                        <div key={item.id}>
                                            <input type="text" {...register1(`skills.${index}`, { required: true })} />
                                            <button type="button" onClick={() => remove(index)}>Remove</button>
                                        </div>
                                    ))}
                                    <div>
                                        <button type="button" onClick={() => append('')}>Add Skill</button>
                                    </div>
                                </div >
                                <button type="submit" className="btn-submit">Submit</button>
                                <button onClick={() => { setIsEdit(false); setFormImage(userData.image) }} className="mt-2" >Cancel</button>
                            </form >
                            <form onSubmit={handleSubmit2(uploadResume)}>
                                <label htmlFor="resume">Resume</label>
                                <input type="file" name="resume" id="resume" {...register2("resume", { required: true })} />
                                {errors2.resume?.type === "required" && <p>Resume is required</p>}
                                <button type="submit" className="btn-submit mt-2">Submit</button>
                                <button onClick={() => { setIsEdit(false); setFormImage(userData.image) }} className="mt-2" >Cancel</button>
                            </form>
                            <form>
                                <label htmlFor="resume">My Resumes</label>
                                {userData.resumes && userData.resumes.map((resume, index) => (
                                    <div key={index} className={styles.resumeLabel}>
                                        <span className={styles.cvBlock}>CV</span>
                                        <a href={resume.resumeFile}>{resume.resumeName}</a>
                                        <button onClick={() => deleteResume(resume._id)} className="btn-danger">Delete</button>
                                    </div>
                                ))}
                                <button onClick={() => { setIsEdit(false); setFormImage(userData.image) }} className="mt-2" >Cancel</button>

                            </form>
                        </div >
                    ) : (
                        <div className="flex justify-center flex-wrap gap-4">
                            <div className={styles.info}>
                                <div className={styles.imageContainer}>
                                    <img src={userData.image} alt="profile" className={styles.image} />
                                </div>
                                <h1 className="flex justify-center mt-1">{userData.name}</h1>
                                <div className="flex justify-center gap-small">
                                    {Array.from({ length: userData.hearts }).map((_, index) => (
                                        <FavoriteIcon key={index} color="error" />
                                    ))}
                                </div>
                                <div className={styles.infoItems}>
                                    <h4>Email</h4>
                                    <p> {userData.email}</p>
                                </div>
                                <div className={styles.infoItems}>
                                    <h4>Phone </h4>
                                    <p> {userData.phone}</p>
                                </div>
                                <div className={styles.infoItems}>
                                    <h4>Reward Points</h4>
                                    <p> {userData.rewardPoints}</p>
                                    <button onClick={buyHeart}>Buy Hearts</button>
                                </div>
                                <div className={styles.skillItem}>
                                    <h3>Skills</h3>
                                    <div className={styles.skills}>
                                        {userData.skills && userData.skills.map((skill, index) => (
                                            <p key={index} className={`${styles.tag} ${styles[`color${index % 4}`]}`} >{skill}</p>
                                        ))}
                                    </div>
                                </div>
                                <div className={styles.skillItem}>
                                    <h3 className="mb-1">My Resumes</h3>
                                    <div className={styles.resumeList}>
                                        {userData.resumes && userData.resumes.map((resume, index) => (
                                            <div key={index} className={`pr-1 ${styles.resumeLabel}`}>
                                                <span className={styles.cvBlock}>CV</span>
                                                <a href={resume.resumeFile}>{resume.resumeName}</a>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {userData.badges && userData.badges.length > 0 ? (
                                    <div className={styles.skillItem}>
                                        <h3>Badges</h3>
                                        <div className={styles.badges}>
                                            {userData.badges.map((badge, index) => (
                                                <div key={index} className={styles.badge}>
                                                    <img src={badge.icon} alt={badge.name} className={styles.badgeIcon} />
                                                    <p>{badge.name}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ) :
                                    <div className={styles.skillItem}>
                                        <h3>Badges</h3>
                                        <p>No badges earned yet</p>
                                    </div>
                                }

                                <button onClick={() => setIsEdit(true)} className="btn-submit mt-1">Edit</button>
                            </div>
                            {userData.badges && <Stats userData={userData} />}

                        </div>
                    )}
                </div >
            )}
        </>
    );
}


export default Profile;