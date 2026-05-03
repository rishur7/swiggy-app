import { useRouteError } from "react-router-dom";
const Error = () => {
    const error = useRouteError();
    return (
        <div>
            <h1>Page Not Found</h1>
            <h1>{error.status} - {error.statusText}</h1>
        </div>
    );
};

export default Error;