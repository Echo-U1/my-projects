import { useState } from "react";
import Reviews from './Reviews';


export default function Login() {
    const account = [
        { id: 1, username: "admin", password: "admin" },
    ];

    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userName, setEnteredUsernames] = useState("");
    const [passWord, setEnteredPasswords] = useState("");
    const [error, setError] = useState("");  // State to handle error messages

    function handleUserNameChange(event) {
        setEnteredUsernames(event.target.value);
    }

    function handlePasswordChange(event) {
        setEnteredPasswords(event.target.value);
    }

    function handleLogin() {
        const user = account.find(
            (account) => account.username === userName && account.password === passWord
        );

        if (user) {
            setIsLoggedIn(true);
            setError(""); // Clear error if login is successful
        } else {
            setError("Invalid username or password!"); // Show error message if login fails
            setEnteredUsernames(""); // Clear the inputs on failed login attempt
            setEnteredPasswords(""); // Clear the password field
        }
    }

    function renderReview() {
        return <Reviews />;
    }

    const renderLoginForm = () => {
        return (
            <div className="login-container">
                <h1>Welcome to Wormmmy's Reviews!</h1>
                <h4>Login to Continue:</h4>

                {/* Display error message if login fails */}
                {error && <div className="error-message">{error}</div>}

                <h3>Username:</h3>
                <input
                    type="text"
                    name="username"
                    id="username"
                    value={userName}
                    onChange={handleUserNameChange}
                    className="login-input"
                />
                <br />
                <h3>Password:</h3>
                <input
                    type="password"
                    name="password"
                    id="password"
                    value={passWord}
                    onChange={handlePasswordChange}
                    className="login-input"
                />
                <br />
                <button onClick={handleLogin} type="button" className="login-btn">Login</button>
            </div>
        );
    };

    return isLoggedIn ? renderReview() : renderLoginForm();
}
