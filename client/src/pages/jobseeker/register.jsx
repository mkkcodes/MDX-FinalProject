import React from 'react'
import { useAuth } from "../../hooks/useAuth"
import { useForm } from "react-hook-form"
import styles from './jobseeker.module.scss'
import { useNavigate } from 'react-router-dom'

const JRegister = () => {
    const { register, handleSubmit, formState: { errors } } = useForm()
    const { registerJobSeeker } = useAuth()
    const navigate = useNavigate()

    return (
        <div className={styles.authContainer}>
            <h1>Jobseeker Register</h1>
            <form className={styles.register} onSubmit={handleSubmit(registerJobSeeker)}>
                <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input type="text" name="name" {...register("name", { required: true })} />
                    {errors.name?.type === 'required' && <p>Name is required</p>}
                </div>
                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    {/* TODO add email validation */}
                    <input type="email" name="email" {...register("email", { required: true })} />
                    {errors.email?.type === 'required' && <p>Email is required</p>}
                </div>
                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input type="password" name="password" {...register("password", { required: true })} />
                    {errors.password?.type === 'required' && <p>Password is required</p>}
                </div>
                <button className="btn-submit" type="submit">Register</button>

                <button className='mt-2' onClick={() => navigate('/jobseeker/login')}>Back</button>

            </form>
        </div>
    );
}

export default JRegister;