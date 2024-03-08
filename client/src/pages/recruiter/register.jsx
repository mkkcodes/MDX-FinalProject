import { useForm } from 'react-hook-form'
import { useContext } from 'react'
import { AuthContext } from '../../context/authContext'

const RRegister = () => {
    const { register, handleSubmit, formState: { errors } } = useForm()
    const { registerRecruiter } = useContext(AuthContext)
    return (
        <>
            <h1>Recruiter Register</h1>
            <form onSubmit={handleSubmit(registerRecruiter)}>
                <div>
                    <label htmlFor="name">Name</label>
                    <input type="text" name="name" {...register("name", { required: true })} />
                    {errors.name?.type === 'required' && <p>Name is required</p>}
                </div>
                <div>
                    <label htmlFor="email">Email</label>
                    {/* TODO add email validation */}
                    <input type="email" name="email" {...register("email", { required: true })} />
                    {errors.email?.type === 'required' && <p>Email is required</p>}
                </div>
                <div>
                    <label htmlFor="password">Password</label>
                    <input type="password" name="password" {...register("password", { required: true })} />
                    {errors.password?.type === 'required' && <p>Password is required</p>}
                </div>
                <button type="submit">Register</button>
            </form>
        </>
    );
}

export default RRegister;