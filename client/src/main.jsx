import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { AuthContextProvider } from './context/authContext.jsx'
import { JobContextProvider } from './context/jobContext.jsx'
import { UserContextProvider } from './context/userContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthContextProvider>
      <UserContextProvider>
        <JobContextProvider>
          <App />
        </JobContextProvider>
      </UserContextProvider>
    </AuthContextProvider>
  </BrowserRouter>
)
