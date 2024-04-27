import { Link } from "react-router-dom";

const NotFound = () => {
    return (
        <div className="m-1">
            <h1>404: Not Found</h1>
            <p>Sorry, the page you are looking for does not exist.</p>
            <Link to="/">Go back to the <span className="underline">homepage.</span></Link>
        </div>
    );
}

export default NotFound;