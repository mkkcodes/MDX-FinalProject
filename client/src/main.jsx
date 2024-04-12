import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { AuthContextProvider } from './context/authContext.jsx'
import { JobContextProvider } from './context/jobContext.jsx'
import { UserContextProvider } from './context/userContext.jsx'
import { PopupContextProvider } from './context/popupContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthContextProvider>
      <UserContextProvider>
        <JobContextProvider>
          <PopupContextProvider>
            <App />
          </PopupContextProvider>
        </JobContextProvider>
      </UserContextProvider>
    </AuthContextProvider>
  </BrowserRouter>
)
