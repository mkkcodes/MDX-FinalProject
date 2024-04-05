import { Routes, Route } from 'react-router-dom'
import JHome from './pages/jobseeker/home.jsx'
import RHome from './pages/recruiter/home.jsx'
import JLogin from './pages/jobseeker/login.jsx'
import RLogin from './pages/recruiter/login.jsx'
import PrivateRoute from './utils/PrivateRoute.jsx'
import Landing from './pages/Landing.jsx'
import RecruiterPrivateRoute from './utils/RecruiterPrivateRoute.jsx'
import RRegister from './pages/recruiter/register.jsx'
import JRegister from './pages/jobseeker/register.jsx'
import Profile from './pages/jobseeker/profile.jsx'
import PostJob from './pages/recruiter/postjob.jsx'
import JobDetails from './pages/jobseeker/jobDetails.jsx'
import MyJobs from './pages/recruiter/myjobs.jsx'
import EmploymentDetails from './pages/recruiter/employmentDetails.jsx'
import AppliedJobs from './pages/jobseeker/appliedJobs.jsx'
import RecruiterProfile from './pages/recruiter/profile.jsx'
import Leaderboard from './pages/jobseeker/leaderboard.jsx'
import Challenges from './pages/recruiter/challenges.jsx'
import './styles/app.scss'

const App = () => {

    return (
        <>
            <Routes>
                <Route path="/" element={<Landing />} index />
                <Route path="/jobseeker/login" element={<JLogin />} />
                <Route path="/jobseeker/register" element={<JRegister />} />
                <Route path="/jobseeker" element={<PrivateRoute />}>
                    <Route path="" element={<JHome />} />
                    <Route path="profile" element={<Profile />} />
                    <Route path="jobs/:id" element={<JobDetails />} />
                    <Route path="applied-jobs" element={<AppliedJobs />} />
                    <Route path="leaderboard" element={<Leaderboard />} />
                    <Route path="challenges" element={<Challenges />} />
                </Route>
                <Route path="/recruiter/login" element={<RLogin />} />
                <Route path="/recruiter/register" element={<RRegister />} />
                <Route path="/recruiter" element={<RecruiterPrivateRoute />}>
                    <Route path="" element={<RHome />} />
                    <Route path="profile" element={<RecruiterProfile />} />
                    <Route path="post-jobs" element={<PostJob />} />
                    <Route path="my-jobs" element={<MyJobs />} />
                    <Route path="jobs/:id" element={<EmploymentDetails />} />
                </Route>
            </Routes>
        </>
    )
}

export default App