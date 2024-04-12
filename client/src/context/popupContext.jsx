import { createContext, useEffect, useState } from "react";
import 'react-toastify/dist/ReactToastify.css';

export const PopupContext = createContext();

export const PopupContextProvider = ({ children }) => {
    const [isPopup, setIsPopup] = useState(false)
    const [notiData, setNotiData] = useState()

    return (
        <PopupContext.Provider value={{ isPopup, setIsPopup, notiData, setNotiData }}>
            {children}
        </PopupContext.Provider>
    )
}
