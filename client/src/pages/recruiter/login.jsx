import React, { useState } from 'react'
import { useAuth } from '../../hooks/useAuth'
import styles from './recruiter.module.scss'
import { Link, useNavigate } from 'react-router-dom'

const RLogin = () => {
    const { loginRecruiter } = useAuth()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate()
    return (
        <div className={styles.authContainer}>
            <h1>Recruiter Login</h1>
            <form className={styles.login}>
                <div className='form-group'>
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" onChange={(e) => setEmail(e.target.value)} value={email} />
                </div>
                <div className='form-group'>
                    <label htmlFor="password">Password</label>
                    <input type="password" id="password" name="password" autoComplete="on" onChange={(e) => setPassword(e.target.value)} value={password} />
                </div>
                <button className="btn-submit" type="submit" onClick={(e) => loginRecruiter(e, email, password)}>Login</button>
                <button className='mt-2' onClick={() => navigate('/')}>Back</button>
                <p>Don't have an account? <Link to="/recruiter/register">Sign up</Link> here.</p>
            </form>
        </div>
    );
}

export default RLogin;