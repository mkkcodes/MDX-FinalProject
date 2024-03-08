import { Link } from "react-router-dom";

const Landing = () => {
    return (
        <>
            <h1>Landing Page</h1>
            <h2>Choose your account type</h2>
            <h3>Jobseeker</h3>
            <ul>
                <li>
                    <Link to="/jobseeker/login">Jobseeker Login</Link>
                </li>
                <li>
                    <Link to="/jobseeker/register">Jobseeker Register</Link>
                </li>
            </ul>
            <h3>Recruiter</h3>
            <ul>
                <li>
                    <Link to="/recruiter/login">Recruiter Login</Link>
                </li>
                <li>
                    <Link to="/recruiter/register">Recruiter Register</Link>
                </li>
            </ul>
        </>
    );
}

export default Landing;