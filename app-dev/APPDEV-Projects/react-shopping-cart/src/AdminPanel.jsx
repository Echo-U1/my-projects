import React, { useState } from "react";
import Login from "./Login";

export default function AdminPanel(props) {
    let accounts = props.accounts;
    const [devlogs, setDevlogs] = useState([]);

    function AddDevlog() {
        let devlog = {
            date: new Date().getFullYear() + "-" + (new Date().getMonth() + 1) + "-" + new Date().getDate(),
            title: document.getElementById("title").value,
            content: document.getElementById("content").value
        };
        setDevlogs(d => [...d, devlog]);
        document.getElementById("title").value = "";
        document.getElementById("content").value = "";
    }

    const renderAccounts = () => {
        return accounts.map((account) => {
            return (
                <div key={account.id}> {/* Moved key to the div */}
                    <h2>{account.username}</h2>
                    <p>{account.role}</p>
                </div>
            );
        });
    };

    const renderDevlogHistory = () => {
        return devlogs.map((devlog, index) => { // Added index for key
            return (
                <div key={index}> {/* Added key here */}
                    <h2>{devlog.title}</h2>
                    <h2>{devlog.date}</h2>
                    <h2>{devlog.content}</h2>
                </div>
            );
        });
    };

    if (props.isLoggedIn === false) { // Ensure prop name is consistent
        return <Login />;
        
    } else {
        return (
            <div>
                <h1>This is the admin panel</h1>
                <p>These are the active accounts:</p>
                {renderAccounts()}
                <br />
                <hr />
                <h4>Admin Devlogs:</h4>
                Title: <input type="text" name="title" id="title" />
                <br />
                Content:
                <br />
                <textarea name="content" id="content" cols="50" rows="10"></textarea>
                <button type="submit" onClick={AddDevlog}>Submit</button>

                <br />
                <h4>Devlog History:</h4>
                <br />
                {renderDevlogHistory()} {/* Added parentheses */}
            </div>
        );
    }
}
