import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from "react";
import axios from "axios";
export default function Welcome() {
    const [data, setData] = useState([]);
    const [error, setError] = useState([]);
    const navigate = useNavigate();
    const handleButtonClick = (e) => {
        e.preventDefault();
        navigate('/register');
    };
    useEffect(() => {
        const fetchData = async () => {
            await axios.get('http://localhost:8080/users/get').then(response => {
                setData(response.data);
            }).catch(error => {
                setError(error.message);
            });
        };
        fetchData();
    }, []);
    const handleLogin = (e) => {
        e.preventDefault();
        debugger
        const username = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const hasUser = data.find(user => user.email == username && user.password == password);
        if (hasUser) {
            navigate('/manageUsers');
        } else {
            alert("Invalid username or password");
        }
    }
    return (
        <div>
            <form className="p-4 col-6">
                <h2>Login</h2>
                <div className="form-group">
                    <label htmlFor="email">Email address</label>
                    <input type="email" className="form-control" id="email" name='email' aria-describedby="emailHelp" placeholder="Enter email" />

                </div>
                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input type="password" className="form-control" id="password" name='password' placeholder="Password" />
                </div>
                <div>
                    <button className='btn btn-primary me-2 mt-3' type="submit" onClick={handleLogin}>Login</button>
                    <button className='btn btn-primary mt-3' onClick={handleButtonClick}>Create Account</button>
                </div>
            </form>

        </div>
    );
}