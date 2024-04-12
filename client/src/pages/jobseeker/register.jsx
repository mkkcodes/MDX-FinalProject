import { useAuth } from "../../hooks/useAuth"
import { useForm } from "react-hook-form"
import styles from './jobseeker.module.scss'

const JRegister = () => {
    const { register, handleSubmit, formState: { errors } } = useForm()
    const { registerJobSeeker } = useAuth()
    return (
        <div className="container flex-column items-center gap-2 mt-5">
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
            </form>
        </div>
    );
}

export default JRegister;