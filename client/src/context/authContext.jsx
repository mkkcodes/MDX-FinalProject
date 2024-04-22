import React, { createContext, useEffect, useCallback, useMemo, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'

export const AuthContext = createContext()

export const AuthContextProvider = ({ children }) => {
    //get the user type from the cookie
    const [isAuthenticated, setIsAuthenticated] = useState(Cookies.get('userType') === 'user' || Cookies.get('userType') === 'recruiter' ? true : false)
    const [userType, setUserType] = useState(Cookies.get('userType'))
    const [user, setUser] = useState(Cookies.get('user'))
    const navigate = useNavigate()

    useEffect(() => {
        if (Cookies.get('userType') === 'user') {
            checkAuthenticatedUser()
        } else if (Cookies.get('userType') === 'recruiter') {
            checkAuthenticatedRecruiter()
        }
    }, [userType, isAuthenticated])

    const checkAuthenticatedUser = async () => {
        await axios.get('http://localhost:5000/user/checkSession', { withCredentials: true }
        ).then((response) => {
            if (response.status === 200) {
                setUserType(response.data.type)
                setUser(response.data.user)
                setIsAuthenticated(true)
            }
        }).catch((error) => {
            if (error.response.status === 401) {
                setIsAuthenticated(false)
            } else {
                console.log(error)
                setIsAuthenticated(false)
            }
        })
    }

    const checkAuthenticatedRecruiter = async () => {
        await axios.get('http://localhost:5000/recruiter/checkSession', { withCredentials: true }
        ).then((response) => {
            if (response.status === 200) {
                setUserType(response.data.type)
                setUser(response.data.user)
                setIsAuthenticated(true)
            }
        }).catch((error) => {
            if (error.response.status === 401) {
                setIsAuthenticated(false)
            } else {
                console.log(error)
                setIsAuthenticated(false)
            }
        })
    }

    const login = useCallback(async (e, email, password) => {
        e.preventDefault();
        await axios.post('http://localhost:5000/user/login', {
            email: email,
            password: password
        }, { withCredentials: true }
        ).then((response) => {
            if (response.status === 200) {
                Cookies.set('userType', response.data.type, { expires: 1 });
                Cookies.set('user', response.data.user, { expires: 1 });
                setUserType(response.data.type);
                setIsAuthenticated(true);
                setUser(response.data.user);
                navigate('/jobseeker');
            }
        }).catch((error) => {
            setIsAuthenticated(false);
            console.log(error);
        });
    }, [setUserType, setIsAuthenticated, setUser, navigate]);

    const registerJobSeeker = useCallback(async (data) => {
        await axios.post('http://localhost:5000/user/register', {
            name: data.name,
            email: data.email,
            password: data.password
        }, { withCredentials: true }
        ).then((response) => {
            if (response.status === 200) {
                Cookies.set('userType', response.data.type, { expires: 1 })
                Cookies.set('user', response.data.user, { expires: 1 })
                setUserType(response.data.type)
                setIsAuthenticated(true)
                setUser(response.data.user)
                navigate('/jobseeker')
            }
        }).catch((error) => {
            setIsAuthenticated(false)
            console.log(error)
        })
    }, [setUserType, setIsAuthenticated, setUser, navigate])

    const logout = useCallback(async () => {
        // e.preventDefault()
        const res = await axios.post('http://localhost:5000/user/logout')
        if (res.status === 200) {
            setIsAuthenticated(false)
            setUserType('')
            Cookies.remove('userType')
            navigate('/')
        }
    }, [setIsAuthenticated, setUserType, navigate])

    const loginRecruiter = useCallback(async (e, email, password) => {
        e.preventDefault()
        await axios.post('http://localhost:5000/recruiter/login', {
            email: email,
            password: password
        }, { withCredentials: true }
        ).then((response) => {
            if (response.status === 200) {
                Cookies.set('userType', response.data.type, { expires: 1 })
                Cookies.set('user', response.data.user, { expires: 1 })
                setUserType(response.data.type)
                setIsAuthenticated(true)
                setUser(response.data.user)
                navigate('/recruiter')
            }
        }).catch((error) => {
            setIsAuthenticated(false)
            console.log(error)
        })
    }, [setUserType, setIsAuthenticated, setUser, navigate])

    const registerRecruiter = useCallback(async (data) => {
        // e.preventDefault()
        await axios.post('http://localhost:5000/recruiter/register', {
            name: data.name,
            email: data.email,
            password: data.password
        }, { withCredentials: true }
        ).then((response) => {
            if (response.status === 200) {
                Cookies.set('userType', response.data.type, { expires: 1 })
                Cookies.set('user', response.data.user, { expires: 1 })
                setUserType(response.data.type)
                setIsAuthenticated(true)
                setUser(response.data.user)
                navigate('/recruiter')
            }
        }).catch((error) => {
            setIsAuthenticated(false)
            console.log(error)
        })
    }, [setUserType, setIsAuthenticated, setUser, navigate])

    const logoutRecruiter = useCallback(async () => {
        // e.preventDefault()
        const res = await axios.post('http://localhost:5000/recruiter/logout')
        if (res.status === 200) {
            setIsAuthenticated(false)
            setUserType('')
            Cookies.remove('userType')
        }
    }, [setIsAuthenticated, setUserType])

    const value = useMemo(() => {
        return {
            isAuthenticated,
            user,
            userType,
            loginRecruiter,
            login,
            registerJobSeeker,
            registerRecruiter,
            logout,
            logoutRecruiter,
        }
    }, [isAuthenticated, userType, loginRecruiter, login, registerJobSeeker, registerRecruiter, logout, logoutRecruiter, user]);

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}
