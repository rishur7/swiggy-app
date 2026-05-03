import { useState } from "react";

const Title = () => {
    let [isLoggedIn, setIsLoggedIn] = useState(true);
    let loginState = isLoggedIn ? "Logout" : "Login";
    return (
        <div>
            <h1>Swiggy Site</h1>
            <button
            className="button-yellow"
            onClick={() => {
                setIsLoggedIn(!isLoggedIn);
                window.location.reload();
            }}
            >{loginState}</button>
        </div>
    );
}

export default Title;