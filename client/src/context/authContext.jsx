import { createContext, useEffect, useState } from 'react'
import axios from 'axios'
import Cookies from 'js-cookie'

export const AuthContext = createContext()

export const AuthContextProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false)
    const [userType, setUserType] = useState('')

    useEffect(() => {
        if (Cookies.get('userType') === 'user') {
            checkAuthenticatedUser()
        } else if (Cookies.get('userType') === 'recruiter') {
            checkAuthenticatedRecruiter()
        }
    }, [])

    const checkAuthenticatedUser = async () => {
        await axios.get('http://localhost:5000/user/checkSession', { withCredentials: true }
        ).then((response) => {
            if (response.status === 200) {
                Cookies.set('userType', response.data.type, { expires: 1 })
                setUserType(response.data.type)
                setIsAuthenticated(true)
            }
        }).catch((error) => {
            setIsAuthenticated(false)
        })
    }

    const checkAuthenticatedRecruiter = async () => {
        await axios.get('http://localhost:5000/recruiter/checkSession', { withCredentials: true }
        ).then((response) => {
            if (response.status === 200) {
                Cookies.set('userType', response.data.type, { expires: 1 })
                setUserType(response.data.type)
                setIsAuthenticated(true)
            }
        }).catch((error) => {
            setIsAuthenticated(false)
        })
    }

    const login = async (e, email, password) => {
        e.preventDefault()
        await axios.post('http://localhost:5000/user/login', {
            email: email,
            password: password
        }, { withCredentials: true }
        ).then((response) => {
            if (response.status === 200) {
                Cookies.set('userType', response.data.type, { expires: 1 })
                setUserType(response.data.type)
                setIsAuthenticated(true)
            }
        }).catch((error) => {
            setIsAuthenticated(false)
            console.log(error)
        })
    }

    const register = async (e, name, email, password) => {
        e.preventDefault()
        await axios.post('http://localhost:5000/user/register', {
            name: name,
            email: email,
            password: password
        }, { withCredentials: true }
        ).then((response) => {
            if (response.status === 200) {
                Cookies.set('userType', response.data.type, { expires: 1 })
                setUserType(response.data.type)
                setIsAuthenticated(true)
            }
        }).catch((error) => {
            setIsAuthenticated(false)
            console.log(error)
        })
    }

    const logout = async (e) => {
        // e.preventDefault()
        const res = await axios.post('http://localhost:5000/user/logout')
        if (res.status === 200) {
            setIsAuthenticated(false)
            setUserType('')
            Cookies.remove('userType')
        }
    }

    const loginRecruiter = async (e, email, password) => {
        e.preventDefault()
        await axios.post('http://localhost:5000/recruiter/login', {
            email: email,
            password: password
        }, { withCredentials: true }
        ).then((response) => {
            if (response.status === 200) {
                Cookies.set('userType', response.data.type, { expires: 1 })
                setUserType(response.data.type)
                setIsAuthenticated(true)
            }
        }).catch((error) => {
            setIsAuthenticated(false)
            console.log(error)
        })
    }

    const registerRecruiter = async (e, name, email, password) => {
        e.preventDefault()
        await axios.post('http://localhost:5000/recruiter/register', {
            name: name,
            email: email,
            password: password
        }, { withCredentials: true }
        ).then((response) => {
            if (response.status === 200) {
                Cookies.set('userType', response.data.type, { expires: 1 })
                setUserType(response.data.type)
                setIsAuthenticated(true)
            }
        }).catch((error) => {
            setIsAuthenticated(false)
            console.log(error)
        })
    }

    const logoutRecruiter = async (e) => {
        // e.preventDefault()
        const res = await axios.post('http://localhost:5000/recruiter/logout')
        if (res.status === 200) {
            setIsAuthenticated(false)
            setUserType('')
            Cookies.remove('userType')
        }
    }

    return (
        <AuthContext.Provider value={{
            checkAuthenticatedUser, checkAuthenticatedRecruiter, login, logout, register, isAuthenticated, setIsAuthenticated
            , loginRecruiter, logoutRecruiter, registerRecruiter, userType
        }}>
            {children}
        </AuthContext.Provider>
    )
}