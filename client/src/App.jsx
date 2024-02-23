import { Routes, Route, Link } from 'react-router-dom';
import JHome from './pages/jobseeker/home.jsx';
import RHome from './pages/recruiter/home.jsx';
import JLogin from './pages/jobseeker/login.jsx';
import RLogin from './pages/recruiter/login.jsx';
import Navigation from './components/Navigation/index.jsx';
import { useState } from 'react';
import PrivateRoute from './utils/PrivateRoute.jsx';
import Landing from './pages/Landing.jsx';
import RecruiterPrivateRoute from './utils/RecruiterPrivateRoute.jsx';

const App = () => {

    return (
        <>
            <Navigation />
            <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/jobseeker" element={<PrivateRoute />}>
                    <Route path="" element={<JHome />} />
                </Route>
                <Route path="/jobseeker/login" element={<JLogin />} />
                <Route path="/recruiter/login" element={<RLogin />} />
                <Route path="/recruiter" element={<RecruiterPrivateRoute />}>
                    <Route path="" element={<RHome />} />
                </Route>
            </Routes>
        </>
    );
}

export default App;