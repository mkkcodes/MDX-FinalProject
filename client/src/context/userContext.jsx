import { createContext, useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import useFetch from "../hooks/useFetch";

export const UserContext = createContext()

export const UserContextProvider = ({ children }) => {
    const { user } = useAuth()
    const { data, loading, error } = useFetch(`http://localhost:8000/users/${user}`)
    const [userData, setUserData] = useState({})

    useEffect(() => {
        if (data) {
            setUserData(data)
        }
    }, [data])

    return (
        <UserContext.Provider value={{ userData, setUserData }}>
            {children}
        </UserContext.Provider>
    )
}