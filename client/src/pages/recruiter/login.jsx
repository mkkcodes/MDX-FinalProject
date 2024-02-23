import { useContext, useState } from 'react'
import { AuthContext } from '../../context/authContext'

const RLogin = () => {
    const { loginRecruiter } = useContext(AuthContext)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    return (
        <>
            <h1>Recruiter Login</h1>
            <form>
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" onChange={(e) => setEmail(e.target.value)} value={email} />
                <label htmlFor="password">Password</label>
                <input type="password" id="password" name="password" autoComplete="on" onChange={(e) => setPassword(e.target.value)} value={password} />
                <button type="submit" onClick={(e) => loginRecruiter(e, email, password)}>Login</button>
            </form>
        </>
    );
}

export default RLogin;