import { Routes, Route, Link } from 'react-router-dom';
import JHome from './pages/jobseeker/home.jsx';
import RHome from './pages/recruiter/home.jsx';
import JLogin from './pages/jobseeker/login.jsx';
import RLogin from './pages/recruiter/login.jsx';
import Navigation from './components/Navigation/index.jsx';
import { useState } from 'react';

const App = () => {
    //TODO: Retrieve from local storage
    const [isAuthenticated, setIsAuthenticated] = useState(false)



    return (
        <>
            <Navigation />
            <Routes>
                <Route path="/jobseeker">
                    <Route path="" element={<JHome />} />
                    <Route path="login" element={<JLogin />} />
                </Route>
                <Route path="/recruiter">
                    <Route path="" element={<RHome />} />
                    <Route path="login" element={<RLogin />} />
                </Route>
            </Routes>
        </>
    );
}

export default App;