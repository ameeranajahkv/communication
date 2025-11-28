import axios from 'axios';
import { useNavigate } from 'react-router-dom'; 
export default function Register() {
    const navigate = useNavigate();
    const handleSubmit = async (e) => {
        e.preventDefault();
        debugger
        const regForm = document.getElementById('registerForm');
        const formData = new FormData(regForm);
        const userData = Object.fromEntries(formData.entries());
        
        try {
            await axios.post(`http://localhost:8080/users/create`, userData);
            alert('Item added successfully!');
            navigate('/manageUsers');
        } catch (error) {
            console.error('Error deleting item:', error);
            // Handle error
        }
    };
    return <div>
        <form className="p-4 col-6" id="registerForm" onSubmit={handleSubmit}>
            <h2>Register</h2>
            <div className="form-group">
                <label htmlFor="firstName">First Name</label>
                <input type="text" className="form-control" id="firstName" name='firstName' placeholder="Enter first name" />
            </div>
            <div className="form-group">
                <label htmlFor="lastName">Last Name</label>
                <input type="text" className="form-control" id="lastName" name='lastName' placeholder="Last Name" />
            </div>
            <div className="form-group">
                <label htmlFor="email">Email address</label>
                <input type="email" className="form-control" id="email" name='email' aria-describedby="emailHelp" placeholder="Enter email" />

            </div>
            <div className="form-group">
                <label htmlFor="password">Password</label>
                <input type="password" className="form-control" id="password" name='password' placeholder="Password" />
            </div>
            <div>
                <button className='btn btn-primary me-2 mt-3' type="submit">Submit</button>
            </div>
        </form></div>
}