import React from 'react'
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
import Profile from './pages/jobseeker/profile/profile.jsx'
import PostJob from './pages/recruiter/postjob.jsx'
import MyJobs from './pages/recruiter/myjobs.jsx'
import AppliedJobs from './pages/jobseeker/appliedJobs/appliedJobs.jsx'
import EmploymentDetails from './pages/recruiter/employmentDetails.jsx'
import RecruiterProfile from './pages/recruiter/profile.jsx'
import Leaderboard from './pages/jobseeker/leaderboard.jsx'
import './styles/app.scss'
import ViewProfile from './pages/viewprofile.jsx'
import NotFound from './pages/404.jsx'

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
                    <Route path="applied-jobs" element={<AppliedJobs />} />
                    <Route path="leaderboard" element={<Leaderboard />} />
                    <Route path="recruiter/:id" element={<ViewProfile />} />
                </Route>
                <Route path="/recruiter/login" element={<RLogin />} />
                <Route path="/recruiter/register" element={<RRegister />} />
                <Route path="/recruiter" element={<RecruiterPrivateRoute />}>
                    <Route path="" element={<RHome />} />
                    <Route path="profile" element={<RecruiterProfile />} />
                    <Route path="post-jobs" element={<PostJob />} />
                    <Route path="my-jobs" element={<MyJobs />} />
                    <Route path="jobs/:id" element={<EmploymentDetails />} />
                    <Route path="jobseeker/:id" element={<ViewProfile />} />
                </Route>
                <Route path="*" element={<NotFound />} /> // Add the 404 route
            </Routes>
        </>
    )
}

export default App