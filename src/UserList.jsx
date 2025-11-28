import { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import axios from "axios";
export default function userList() {
    const [data, setData] = useState([]);
    const [id, setId] = useState(null);
    const [error, setError] = useState([]);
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

    const confirmDelete = async () => {
        try {
            await axios.delete(`http://localhost:8080/users/delete/${id}`);
            setData(data.filter(item => item.id !== id));
            alert('Item deleted successfully!');           
        } catch (error) {
            console.error('Error deleting item:', error);
            // Handle error
        }
    };
    const handleId = (id) => {
        setId(id);
    };
    const navigate = useNavigate();
    const handleButtonClick = (id) => {
        debugger
        navigate(`/editUser/${id}`);
    };
    return (<div className="p-4 table-responsive col-6">
        <h1>Users</h1>
        <table className="table table-striped table-hover" border="1" cellSpacing="0">
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Email</th>
                </tr>
            </thead>
            <tbody>
                {
                    data.map((item, index) => (
                        <tr key={index}>
                            <td>{item.id}</td>
                            <td>{item.firstName + ` ` + item.lastName}</td>
                            <td>{item.email}</td>
                            <td>
                                <button className="btn btn-primary btn-sm me-2" onClick={handleButtonClick.bind(this, item.id)}>
                                    <i className="fas fa-edit"></i> Edit
                                </button>
                                <button className="btn btn-danger btn-sm" data-bs-toggle="modal" data-bs-target="#exampleModal" onClick={handleId.bind(this, item.id)}>
                                    <i className="fas fa-trash-alt"></i> Delete
                                </button>
                            </td>
                        </tr>
                    ))
                }
            </tbody>
        </table>
        <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title" id="exampleModalLabel">Delete User</h5>
                        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div className="modal-body">
                        are you sure you want to delete this user?
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                        <button type="button" className="btn btn-primary" data-bs-dismiss="modal" onClick={confirmDelete}>OK</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
    )
}