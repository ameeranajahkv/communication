import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import axios from "axios";
export default function EditUser() {
    let { id } = useParams();
    const [data, setData] = useState([]);
    useEffect(() => {
        const fetchData = async () => {
            await axios.get(`http://localhost:8080/users/get/${id}`).then(response => {
                setData(response.data);
                console.log(response.data);

            }).catch(error => {
                setError(error.message);
            });
        };
        fetchData();
    }, []);
    const navigate = useNavigate();
    const handleSubmit = async (e) => {
        e.preventDefault();
        debugger
        const editForm = document.getElementById('editForm');
        const formData = new FormData(editForm);
        const userData = Object.fromEntries(formData.entries());

        try {
            await axios.put(`http://localhost:8080/users/update/${id}`, userData);
            alert('Item updated successfully!');
            navigate('/manageUsers');
        } catch (error) {
            console.error('Error deleting item:', error);
            // Handle error
        }
    };
    return <div><form className="p-4 col-6" id="editForm" onSubmit={handleSubmit}>
        <h2>Edit User</h2>
        <div className="form-group">
            <label htmlFor="firstName">First Name</label>
            <input type="text" className="form-control" id="firstName" name="firstName" defaultValue={data.firstName} placeholder="Enter first name" />

        </div>
        <div className="form-group">
            <label htmlFor="lastName">Last Name</label>
            <input type="text" className="form-control" id="lastName" name="lastName" defaultValue={data.lastName} placeholder="Last Name" />
        </div>
        <div className="form-group">
            <label htmlFor="email">Email address</label>
            <input type="email" className="form-control" id="email" name="email" defaultValue={data.email} aria-describedby="emailHelp" placeholder="Enter email" />

        </div>
        <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" className="form-control" id="password" name="password" defaultValue={data.password} placeholder="Password" />
        </div>
        <div>
            <button className='btn btn-primary me-2 mt-3' type="submit">Submit</button>
        </div>
    </form></div>
}