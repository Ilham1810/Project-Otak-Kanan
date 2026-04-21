import React, { useState, useEffect } from "react";
import { FaAngleDoubleRight, FaAngleRight, FaAngleDoubleLeft, FaAngleLeft } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function ScheduleUserPage() {
  const [keyword, setKeyword] = useState("");
  const [schedules, setSchedules] = useState([]);
  const [modal, setModal] = useState({ action: "", schedule: null });
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [users, setUsers] = useState([]);
  const [scheduleDatas, setScheduleDatas] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      window.location.href = '/login';
      return;
    }

    async function fetchSchedules() {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/susers/datas', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        const result = await response.json();
        setSchedules(result);
      } catch (error) {
        console.error('Error fetching schedules:', error);
        if (error.response && error.response.status === 401) {
          window.location.href = '/login';
        }
      }
    }

    async function fetchUsers() {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/users/datas', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        const result = await response.json();
        setUsers(result); 
      } catch (error) {
        console.error('Error fetching users:', error);
      }
    }

    async function fetchScheduleDatas() {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/schedules/datas', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        const result = await response.json();
        setScheduleDatas(result);
      } catch (error) {
        console.error('Error fetching schedule datas:', error);
        if (error.response && error.response.status === 401) {
          window.location.href = '/login';
        }
      }
    }

    fetchSchedules();
    fetchUsers();
    fetchScheduleDatas();
  }, []);

  const combinedSchedules = schedules.map(schedule => {
    const user = users.find(u => u.id === schedule.user_id);
    const scheduleData = scheduleDatas.find(s => s.id === schedule.schedule_id);

    return {
      ...schedule,
      username: user ? user.name : "Unknown User",
      schedule_name: scheduleData ? scheduleData.name : "Not yet assigned"
    };
  });

  const filter = combinedSchedules.filter(
    (schedule) =>
      schedule.username.toLowerCase().includes(keyword.toLowerCase()) ||
      schedule.schedule_name.toLowerCase().includes(keyword.toLowerCase())
  );

  const handleEdit = (schedule) => {
    setModal({ action: "edit", schedule });
  };

  const handleSave = async (schedule) => {
    const token = localStorage.getItem('token');
    try {
      const response = await fetch('http://127.0.0.1:8000/api/susers', {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(schedule),
      });

      if (!response.ok) {
        throw new Error("Failed to save schedule");
      }

      // Refresh the page after saving
      window.location.reload();
    } catch (error) {
      console.error("Error saving schedule:", error);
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

  const paginatedSchedules = filter.slice(
    (currentPage - 1) * entriesPerPage,
    currentPage * entriesPerPage
  );

  return (
    <main className="h-full overflow-y-auto bg-gray-50">
      <div className="container grid px-6 mx-auto">
        <div className="my-6 flex justify-between items-center">
          <h2 className="text-2xl font-semibold text-gray-700">Tabel Schedule User</h2>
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
                      <col className="w-[89.7917px]" />
                      <col className="w-[212.781px]" />
                      <col className="w-[199.552px]" />
                      <col className="w-[395.875px]" />
                    </colgroup>
                    <thead>
                      <tr className="text-xs font-semibold tracking-wide text-left text-gray-600 uppercase border-b bg-gray-50">
                        <th className="cursor-pointer relative pr-[30px] text-center p-[10px] border-b-[1px] border-gray-600 font-bold">
                          No
                        </th>
                        <th className="cursor-pointer relative pr-[30px] text-center p-[10px] border-b-[1px] border-gray-600 font-bold">
                          USER NAME
                        </th>
                        <th className="cursor-pointer relative pr-[30px] text-center p-[10px] border-b-[1px] border-gray-600 font-bold">
                          SCHEDULE NAME
                        </th>
                        <th className="cursor-pointer relative pr-[30px] text-center p-[10px] border-b-[1px] border-gray-600 font-bold">
                          ACTION
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y text-xs text-gray-600">
                      {paginatedSchedules.map((s, index) => (
                        <tr key={index} className="h-10">
                          <td className="text-center py-[8px] px-[10px]">{index + 1}</td>
                          <td className="text-center py-[8px] px-[10px]">{s.username}</td>
                          <td className="text-center py-[8px] px-[10px]">{s.schedule_name}</td>
                          <td className="text-center py-[8px] px-[10px]">
                            <div className="btn-group flex gap-6 justify-center">
                              <button
                                onClick={() => handleEdit(s)}
                                className="px-4 py-2 inline-block text-sm font-medium text-white transition-colors duration-150 bg-blue-600 border border-transparent rounded-lg active:bg-blue-600 hover:bg-blue-700 focus:outline-none focus:shadow-outline-purple"
                              >
                                Assign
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
                    Showing {paginatedSchedules.length} of {filter.length} entries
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
        <ScheduleModal
          action={modal.action}
          schedule={modal.schedule}
          onClose={() => setModal({ action: "", schedule: null })}
          onSave={handleSave}
          users={users} 
          scheduleDatas={scheduleDatas} 
        />
      )}
    </main>
  );
}

function ScheduleModal({ action, schedule, onClose, onSave, users, scheduleDatas }) { // receiving users and scheduleDatas props
  const [formData, setFormData] = useState(
    schedule || {
      user_id: "",
      schedule_id: "",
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
    onSave(formData); // Send formData to handleSave
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-[90%] md:w-[50%]">
        <h2 className="text-xl font-bold mb-4">
          {action === "add" ? "Add Schedule" : "Edit Schedule"}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
            <input
              type="text"
              name="user_name"
              value={users.find(user => user.id === formData.user_id)?.name || "Unknown User"} // Find user by user_id and display name
              className="p-2 border rounded"
              readOnly // Make it readonly
            />
            <select
              name="schedule_id"
              value={formData.schedule_id || ""} // Ensure it shows "Select Schedule" if the value is null
              onChange={handleChange}
              className="p-2 border rounded"
            >
              <option value="" disabled>Select Schedule</option> {/* Default option */}
              {scheduleDatas.map(schedule => (
                <option key={schedule.id} value={schedule.id}>
                  {schedule.name}
                </option>
              ))}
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
