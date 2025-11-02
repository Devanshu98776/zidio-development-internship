import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Users = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = () => {
    axios.get('http://localhost:3001/user/fetch')
      .then(res => {
        setUsers(res.data);
      })
      .catch(err => {
        console.error("Error fetching users:", err);
      });
  };

  const toggleStatus = (userId, currentStatus) => {
    const updatedStatus = currentStatus === 1 ? 0 : 1;

    axios.put(`http://localhost:3001/user/status/${userId}`, { status: updatedStatus })
      .then(() => {
        setUsers(prev =>
          prev.map(user =>
            user._id === userId ? { ...user, status: updatedStatus } : user
          )
        );
      })
      .catch(err => {
        console.error("Error updating status:", err);
      });
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">User List</h2>
      <table className="table-auto w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2">#</th>
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Email</th>
            <th className="border px-4 py-2">Role</th>
            <th className="border px-4 py-2">Status</th>
            <th className="border px-4 py-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, i) => (
            <tr key={user._id}>
              <td className="border px-4 py-2">{i + 1}</td>
              <td className="border px-4 py-2">{user.name}</td>
              <td className="border px-4 py-2">{user.email}</td>
              <td className="border px-4 py-2">{user.role}</td>
              <td className="border px-4 py-2">
                {user.status === 1 ? "Active" : "Inactive"}
              </td>
              <td className="border px-4 py-2">
                <button
                  onClick={() => toggleStatus(user._id, user.status)}
                  className={`px-3 py-1 rounded text-white ${
                    user.status === 1 ? 'bg-red-500' : 'bg-green-500'
                  }`}
                >
                  {user.status === 1 ? "Deactivate" : "Activate"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Users;
