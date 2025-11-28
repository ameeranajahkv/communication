import { Link, Outlet } from 'react-router-dom';

// Group Chat | Manage Users | Manage Documents | Logout 
export default function Nav() {
    return (<>
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
            <div className="container-fluid">
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
                    <div className="navbar-nav">
                        <a className="nav-link active" aria-current="page" href="/">Welcome</a>
                        <a className="nav-link" href="/groupChat">Chat</a>
                        <a className="nav-link" href="/manageUsers">Users</a>
                        <a className="nav-link" href="/manageDocuments">Documents</a>
                        <a className="nav-link" href="/logout">Logout</a>
                    </div>
                </div>
            </div>
        </nav>
        <div>
            <Outlet />
        </div>
    </>);
}

