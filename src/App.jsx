import React from "react";

import Welcome from "./Welcome";
import ChatList from "./ChatList";
import DocumentList from "./DocumentList";
import Logout from "./LogOut";
import Register from "./Register";
import UserList from "./UserList";
import Nav from "./Nav";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import EditUser from "./EditUser";

export default class App extends React.Component {
  render() { // lifecycle
    return <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Nav />}>
            <Route index element={<Welcome title="Welcome" />} />
            <Route path="/register" element={<Register title="Register" />} />
            <Route path="/groupChat" element={<ChatList title="Chat List" />} />
            <Route path="/manageUsers" element={<UserList title="Manage Users" />} />
            <Route path="/editUser/:id" element={<EditUser title="Edit User" />} />
            <Route path="/manageDocuments" element={<DocumentList title="Manage Documents" />} />
            <Route path="/logout" element={<Logout title="Logout" />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  }
}                 