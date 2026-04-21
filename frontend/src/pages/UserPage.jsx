/* eslint-disable react/prop-types */
import React,{ useState, useEffect } from "react";
import { FaAngleDoubleRight, FaAngleRight, FaAngleDoubleLeft, FaAngleLeft } from "react-icons/fa";

export default function UserPage() {
  const [keyword, setKeyword] = useState("");
  const [users, setUsers] = useState([]);
  const [modal, setModal] = useState({ isOpen: false, action: "", user: null });
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const filter = users.filter(
    (user) =>
      user.email.toLowerCase().includes(keyword.toLowerCase()) ||
      user.name.toLowerCase().includes(keyword.toLowerCase()) ||
      user.role.toLowerCase().includes(keyword.toLowerCase())
  );

  const handleAddUser = () => {
    setModal({ action: "add", user: null });
  };

  const handleShowUser = (user) => {
    setModal({ action: "show", user });
  };

  const handleEditUser = (user) => {
    setModal({ action: "edit", user });
  };

  const handleDeleteUser = async (user) => {
    if (window.confirm(`Are you sure you want to delete ${user.name}?`)) {
      try {
        const token = localStorage.getItem('token');
        console.log('Deleting user with ID:', user.id); // Log user ID being deleted
        const response = await fetch(`http://127.0.0.1:8000/api/users/${user.id}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (!response.ok) {
          const errorText = await response.text();
          throw new Error('Failed to delete user');
        }
  
        // Remove the deleted user from the state
        setUsers(users.filter((u) => u.id !== user.id));
      } catch (error) {
        console.error('Error deleting user:', error);
      }
    }
  };  

  const handleSaveUser = async (user) => {
    console.log('User data to save:', user); // Debugging: cek data pengguna
  
    const token = localStorage.getItem('token');
    if (!token) {
      window.location.href = '/login';
      return;
    }
  
    try {
      let response;
      if (modal.action === "edit") {
        response = await fetch(`http://127.0.0.1:8000/api/users/${user.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(user),
        });
        if (!response.ok) {
          const errorText = await response.text();
          console.error('Error response text:', errorText);
          throw new Error(errorText || 'Failed to update user');
        }
  
        setUsers(users.map((u) => (u.id === user.id ? user : u)));
      } else if (modal.action === "add") {
        response = await fetch(`http://localhost:8000/api/users`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(user),
        });
  
        // Log respons dari server untuk debugging
        const responseText = await response.text();
        console.log('Server response:', responseText);
  
        if (!response.ok) {
          const errorText = responseText;
          console.error('Error response text:', errorText);
          throw new Error(errorText || 'Failed to create user');
        }
  
        const newUser = JSON.parse(responseText); // Parsing respons menjadi JSON
        console.log('Newly added user:', newUser); // Debugging: cek pengguna baru
        setUsers([...users, newUser]);
      }
  
      setModal({ action: "", user: null });
    } catch (error) {
      console.error('Error saving user:', error);
    }
  };

  const handleChangeEntriesPerPage = (e) => {
    setEntriesPerPage(Number(e.target.value));
    setCurrentPage(1);
  };

  const totalPages = Math.ceil(filter.length / entriesPerPage);

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    setCurrentPage(newPage);
  };

  const paginatedUsers = filter.slice(
    (currentPage - 1) * entriesPerPage,
    currentPage * entriesPerPage
  );

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      // Redirect to login page if token does not exist
      window.location.href = '/login';
      return;
    }

    async function fetchUsers() {
      try {
        const response = await fetch('http://localhost/api/users/datas', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        const result = await response.json();
        setUsers(result); // Assuming result is an array of users
      } catch (error) {
        console.error('Error fetching users:', error);
        if (error.response && error.response.status === 401) {
          window.location.href = '/login';
        }
      }
    }
    fetchUsers();
  }, []);

  return (
    <main className="h-full overflow-y-auto bg-gray-50">
      <div className="container grid px-6 mx-auto">
        <div className="my-6 flex justify-between items-center">
          <h2 className="text-2xl font-semibold text-gray-700">Tabel Users</h2>
          <button
            onClick={handleAddUser}
            className="add-button px-4 py-2 text-sm font-medium text-white transition-colors duration-150 bg-orange-500 border border-transparent rounded-lg active:bg-orange-500 hover:bg-orange-600 focus:outline-none focus:shadow-outline-purple"
          >
            Add User
          </button>
        </div>
        <div className="w-full overflow-hidden rounded-lg shadow-xs">
          <div className="w-full overflow-x-auto bg-white p-4">
            <div className="dt-container dt-empty-footer">
              <div className="flex items-center justify-between">
                <div className="flex gap-3">
                  <select
                    value={entriesPerPage}
                    onChange={handleChangeEntriesPerPage}
                    className="p-1"
                  >
                    <option value="10">10</option>
                    <option value="25">25</option>
                    <option value="50">50</option>
                    <option value="100">100</option>
                  </select>
                  <label htmlFor="">entries per page</label>
                </div>
                <div className="dt-layout-cell dt-end">
                  <label htmlFor="">Search:</label>
                  <input
                    type="text"
                    onChange={(e) => setKeyword(e.target.value)}
                    className="border-[1px] border-black rounded-[3px] p-1 bg-transparent text-inherit ml-[3px]"
                  />
                </div>
              </div>
              <div className="block clear-both mt-5">
                <div className="p-1">
                  <table className="w-full whitespace-no-wrap">
                    <colgroup>
                      <col className="w-[67.8229px]" />
                      <col className="w-[140.198px]" />
                      <col className="w-[140.198px]" />
                      <col className="w-[232.312px]" />
                      <col className="w-[341.469px]" />
                    </colgroup>
                    <thead>
                      <tr className="text-xs font-semibold tracking-wide text-left text-gray-600 uppercase border-b bg-gray-50">
                        <th className="cursor-pointer relative pr-[30px] text-center p-[10px] border-b-[1px] border-gray-600 font-bold">
                          ID
                        </th>
                        <th className="cursor-pointer relative pr-[30px] text-center p-[10px] border-b-[1px] border-gray-600 font-bold">
                          NAME
                        </th>
                        <th className="cursor-pointer relative pr-[30px] text-center p-[10px] border-b-[1px] border-gray-600 font-bold">
                          ROLE
                        </th>
                        <th className="cursor-pointer relative pr-[30px] text-center p-[10px] border-b-[1px] border-gray-600 font-bold">
                          EMAIL
                        </th>
                        <th className="cursor-pointer relative pr-[30px] text-center p-[10px] border-b-[1px] border-gray-600 font-bold">
                          ACTION
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y text-xs text-gray-600">
                      {paginatedUsers.map((u, index) => (
                        <tr key={index} className="h-10">
                          <td className="text-center py-[8px] px-[10px]">{u.id}</td>
                          <td className="text-center py-[8px] px-[10px]">{u.name}</td>
                          <td className="text-center py-[8px] px-[10px]">{u.role}</td>
                          <td className="text-center py-[8px] px-[10px]">{u.email}</td>
                          <td className="text-center py-[8px] px-[10px]">
                            <div className="btn-group flex gap-6 justify-center">
                              <button
                                onClick={() => handleShowUser(u)}
                                className="px-4 py-2 inline-block text-sm font-medium text-white transition-colors duration-150 bg-green-600 border border-transparent rounded-lg active:bg-green-600 hover:bg-green-700 focus:outline-none focus:shadow-outline-purple"
                              >
                                Show
                              </button>
                              <button
                                onClick={() => handleEditUser(u)}
                                className="px-4 py-2 inline-block text-sm font-medium text-white transition-colors duration-150 bg-blue-600 border border-transparent rounded-lg active:bg-blue-600 hover:bg-blue-700 focus:outline-none focus:shadow-outline-purple"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => handleDeleteUser(u)}
                                className="px-4 py-2 inline-block text-sm font-medium text-white transition-colors duration-150 bg-red-600 border border-transparent rounded-lg active:bg-red-600 hover:bg-red-700 focus:outline-none focus:shadow-outline-purple"
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="flex justify-between mx-10 my-5">
                <div>
                  <p>
                    Showing {paginatedUsers.length} of {filter.length} entries
                  </p>
                </div>
                <div className="flex items-center gap-5">
                  <FaAngleDoubleLeft
                    onClick={() => handlePageChange(1)}
                    className={`cursor-pointer ${currentPage === 1 && "text-gray-300"}`}
                  />
                  <FaAngleLeft
                    onClick={() => handlePageChange(currentPage - 1)}
                    className={`cursor-pointer ${currentPage === 1 && "text-gray-300"}`}
                  />
                  {[...Array(totalPages)].map((_, i) => (
                    <button
                      key={i}
                      onClick={() => handlePageChange(i + 1)}
                      className={`px-2 py-1 ${currentPage === i + 1 ? "bg-gray-300" : "bg-white"}`}
                    >
                      {i + 1}
                    </button>
                  ))}
                  <FaAngleRight
                    onClick={() => handlePageChange(currentPage + 1)}
                    className={`cursor-pointer ${currentPage === totalPages && "text-gray-300"}`}
                  />
                  <FaAngleDoubleRight
                    onClick={() => handlePageChange(totalPages)}
                    className={`cursor-pointer ${currentPage === totalPages && "text-gray-300"}`}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {modal.action && (
        <UserModal
          action={modal.action}
          user={modal.user}
          onClose={() => setModal({ action: "", user: null })}
          onSave={handleSaveUser}
        />
      )}
    </main>
  );
}

function UserModal({ action, user, onClose, onSave }) {
  const [formData, setFormData] = useState(
    user || {
      name: "",
      role: "",
      email: "",
      password: "",
      full_name: "",
      birth_date: "",
      join_date: "",
      points: "",
      gender: "",
      phone: "",
      religion: "",
      company_name: "",
      company_branch: "",
      position: "",
      division: "",
    }
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-[90%] md:w-[50%]">
        <h2 className="text-xl font-bold mb-4">
          {action === "add" ? "Add User" : action === "edit" ? "Edit User" : "View User"}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h1 className="ml-2">Name</h1>
              <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              disabled={action === "show"}
              placeholder="Ilham"
              className="p-2 border rounded flex-grow"
            />
            </div>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              disabled={action === "show"}
              className="p-2 border rounded"
            >
              <option value="" disabled>
                Select Role
              </option>
              <option value="super_admin">Super Admin</option>
              <option value="admin">Admin</option>
              <option value="client">Client</option>
            </select>
            <div>
              <h1 className="ml-2">Email</h1>
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              disabled={action === "show"}
              placeholder="ilham@gmail.com"
              className="p-2 border rounded flex-grow"
            />
            </div>
            <div>
              <h1 className="ml-2">Password</h1>
              {action !== "show" && (
                <input
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="******"
                  className="p-2 border rounded flex-grow"
                />
              )}
            </div>
            <div>
              <h1 className="ml-2">Full Name</h1>
              <input
              name="full_name"
              value={formData.full_name}
              onChange={handleChange}
              disabled={action === "show"}
              placeholder="Ilham Putra Sidoarjo"
              className="p-2 border rounded flex-grow"
            />
            </div>
            
            <input
              name="birth_date"
              type="date"
              value={formData.birth_date}
              onChange={handleChange}
              disabled={action === "show"}
              placeholder="Birth Date"
              className="p-2 border rounded"
            />
            <input
              name="join_date"
              type="date"
              value={formData.join_date}
              onChange={handleChange}
              disabled={action === "show"}
              placeholder="Join Date"
              className="p-2 border rounded"
            />
            <div>
              <h1 className="ml-2">Points</h1>
              <input
              name="points"
              value={formData.points}
              onChange={handleChange}
              disabled={action === "show"}
              placeholder="1000"
              type="number"
              className="p-2 border rounded flex-grow"
            />
            </div>
            
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              disabled={action === "show"}
              className="p-2 border rounded"
            >
              <option value="" disabled>
                Select Gender
              </option>
              <option value="man">Male</option>
              <option value="woman">Female</option>
            </select>
            <div>
              <h1 className="ml-2">Phone</h1>
              <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              disabled={action === "show"}
              placeholder="08123456789"
              className="p-2 border rounded flex-grow"
            />
            </div>
            
            <select
              name="religion"
              value={formData.religion}
              onChange={handleChange}
              disabled={action === "show"}
              placeholder="Religion"
              className="p-2 border rounded"
            >
              <option value="" disabled>
                Religion
              </option>
              <option value="islam">Islam</option>
              <option value="kristen_protestan">Kristen Protestan</option>
              <option value="katolik">Katolik</option>
              <option value="hindu">Hindu</option>
              <option value="buddha">Buddha</option>
              <option value="konghuchu">Konghuchu</option>
            </select>
            <div>
              <h1 className="ml-2">Company Name</h1>
              <input
              name="company_name"
              value={formData.company_name}
              onChange={handleChange}
              disabled={action === "show"}
              placeholder="Green Solutions"
              className="p-2 border rounded flex-grow"
            />
            </div>
            <div>
              <h1 className="ml-2">Company Branch</h1>
              <input
              name="company_branch"
              value={formData.company_branch}
              onChange={handleChange}
              disabled={action === "show"}
              placeholder="Head Office"
              className="p-2 border rounded"
            />
            </div>
            
            <select
              name="Position"
              value={formData.gender}
              onChange={handleChange}
              disabled={action === "show"}
              className="p-2 border rounded"
            >
              <option value="" disabled>
                Position
              </option>
              <option value="Position">Position 1</option>
              <option value="Position">Position 2</option>
            </select>
            
            <select
              name="Division"
              value={formData.gender}
              onChange={handleChange}
              disabled={action === "show"}
              className="p-2 border rounded"
            >
              <option value="" disabled>
                Division
              </option>
              <option value="Division">Division 1</option>
              <option value="Division">Division 2</option>
            </select>
          </div>
          <div className="mt-4 flex justify-end gap-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 text-black rounded"
            >
              Cancel
            </button>
            {action !== "show" && (
              <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">
                Save
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
