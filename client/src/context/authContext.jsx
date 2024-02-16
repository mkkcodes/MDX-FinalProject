import { createContext, useEffect, useState } from 'react'
import axios from 'axios'

export const AuthContext = createContext()

export const AuthContextProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false)
    useEffect(() => {
        checkAuthenticated()
    }, [])

    const checkAuthenticated = async () => {
        await axios.get('http://localhost:5000/user/checkSession', { withCredentials: true }
        ).then((response) => {
            if (response.status === 200) {
                setIsAuthenticated(true)
            }
        }).catch((error) => {
            console.log(error)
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
                setIsAuthenticated(true)
            }
        }).catch((error) => {
            setIsAuthenticated(false)
            console.log(error)
        })
    }

    const logout = async (e) => {
        e.preventDefault()
        await axios.post('http://localhost:5000/user/logout', { withCredentials: true }
        ).then(() => {
            setIsAuthenticated(false)
        }).catch((error) => {
            console.log(error)
        })
    }

    return (
        <AuthContext.Provider value={{ checkAuthenticated, login, register, isAuthenticated }}>
            {children}
        </AuthContext.Provider>
    )
}