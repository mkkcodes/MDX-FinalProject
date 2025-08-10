import { Link, useLocation, useNavigate } from "react-router-dom";
import parse from 'html-react-parser'
import { useAuth } from "../../hooks/useAuth";
import useFetch from "../../hooks/useFetch";
import { useForm } from "react-hook-form"
import axios from "axios";
import styles from './jobs.module.scss'
import 'react-quill/dist/quill.snow.css';
import { useContext } from "react";
import { UserContext } from "../../context/userContext";
import { Close as CloseIcon } from "@mui/icons-material"
import { PopupContext } from "../../context/popupContext";
import { findNewNotifications } from "../../utils/newNotiFinder";
import FavoriteIcon from '@mui/icons-material/Favorite';


const JobDetails = ({ job, setJobDetails }) => {
    const { register, handleSubmit, formState: { errors } } = useForm()
    const { userData, setUserData } = useContext(UserContext)
    const { setNotiData, setIsPopup } = useContext(PopupContext)

    let hasApplied = false;
    if (userData) {
        hasApplied = job.applicants.some(applicant => applicant.applicantID === userData._id);
    }


    const applyJob = async (data) => {
        let resumeData = JSON.parse(data.resume);
        await axios.put('http://localhost:8000/jobs/application/' + job._id, {
            applicantID: data.applicantID,
            name: data.name,
            email: data.email,
            phone: data.phone,
            skills: data.skills,
            status: data.status,
            coverLetter: data.coverLetter,
            resumeFile: resumeData.resumeFile,
            resumeName: resumeData.resumeName,
            rewardPoints: data.rewardPoints
        })
            .then((res) => {
                setJobDetails((prev) => {
                    return { ...prev, applicants: [...prev.applicants, data] }
                })
                const newNotifications = findNewNotifications(userData.notifications, res.data.updatedUser.notifications);
                setNotiData(newNotifications.length > 0 && newNotifications)
                setUserData(res.data.updatedUser)
                setIsPopup(true)
            }).catch((error) => {
                console.log(error)
            })

    }

    const navigate = useNavigate()
    const handleProfile = () => {
        navigate('/jobseeker/recruiter/' + job.recruiter._id, { state: { recruiter: job.recruiter } })
    }
    return (
        <div className={`card ${styles.jobDetail}`}>
            <div className={styles.close} onClick={() => setJobDetails(null)}><CloseIcon /></div>
            <h1>{job.title}</h1>
            <div className="pointer" onClick={handleProfile}>{job.recruiter.name}</div>
            <div className="flex items-center gap-small"><h3>Reward Points: </h3> {job.rewardPoints}</div>
            <h3 className="mt-2 mb-1">About the job</h3>
            <div className="text-14">{parse(job.description)}</div>
            <div className="text-14 mt-2 mb-1">Location: {job.location}</div>
            <div className="flex mb-1">
                {job.tags.map((tag, index) => (
                    <div key={index} className={`${styles.tag} ${styles[`color${index % 4}`]}`}>{tag}</div>
                ))}
            </div>
            {job.salary && <div className="text-14">Salary: {job.salary}</div>}

            {userData && (
                <>
                    {hasApplied ? <div>Already applied</div> :
                        job.appliable === false ? <div>Not appliable</div> :
                            userData.hearts < 1 ? <div>Not enough hearts</div> :
                                <form onSubmit={handleSubmit(applyJob)} className="mt-2">
                                    <h3 className="mb-1">Apply now</h3>
                                    <div className="flex mb-1 gap-small">
                                        <h4>Remaining hearts</h4>
                                        {Array.from({ length: userData.hearts }).map((_, index) => (
                                            <FavoriteIcon key={index} color="error" />
                                        ))}
                                    </div>
                                    <input type="hidden" name="applicantID" value={userData._id} {...register("applicantID")} />
                                    <input type="hidden" name="name" value={userData.name}  {...register("name")} />

                                    <input type="hidden" name="email" value={userData.email} {...register("email")} />

                                    <input type="hidden" name="status" value="Applied" {...register("status")} />
                                    <input type="hidden" name="phone" value={userData.phone} {...register("phone")} />
                                    <input type="hidden" name="skills" value={userData.skills} {...register("tags")} />
                                    <input type="hidden" name="rewardPoints" value={userData.rewardPoints} {...register("rewardPoints")} />
                                    <div className="form-group">
                                        <label htmlFor="coverLetter">Coverletter</label>
                                        <textarea name="coverLetter" id="coverLetter" placeholder="Write here..." cols="30" rows="10" {...register("coverLetter")}></textarea>
                                    </div>
                                    {userData.resumes.map((resume, index) => (
                                        //TODO add onClick to redirect to PDF view
                                        <div key={index} className="flex gap-1">
                                            <input type="radio" name="resume" value={JSON.stringify({ resumeFile: resume.resumeFile, resumeName: resume.resumeName })} {...register("resume", { required: true })} />
                                            <label htmlFor="resume" className={styles.resumeLabel}>
                                                <span className={styles.cvBlock}>CV</span>
                                                <span className={styles.cvText}>{resume.resumeName}</span>
                                            </label>
                                            {errors.resume?.type === 'required' && <p>Resume is required</p>}
                                        </div>

                                    ))}
                                    {userData.resumes && userData.resumes.length > 0 ?
                                        <button type="submit" className="btn-submit">Apply</button>
                                        : <p>No resumes uploaded</p>}

                                </form>

                    }
                </>
            )}
        </div>
    );
}

export default JobDetails;