/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import { useState, useEffect } from "react";
import { FaAngleDoubleRight, FaAngleRight, FaAngleDoubleLeft, FaAngleLeft } from "react-icons/fa";

export default function MeetingPage() {
  const [keyword, setKeyword] = useState("");
  const [meetings, setMeetings] = useState([]);
  const [modal, setModal] = useState({ action: "", meeting: null });
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);

  const filter = meetings.filter(
    (meeting) =>
      meeting.title.toLowerCase().includes(keyword.toLowerCase())
  );

  const handleAddMeeting = () => {
    setModal({ action: "add", meeting: null });
  };

  const handleShowMeeting = (meeting) => {
    setModal({ action: "show", meeting });
  };

  const handleEditMeeting = (meeting) => {
    setModal({ action: "edit", meeting });
  };

  const handleDeleteMeeting = async (meeting) => {
    if (window.confirm(`Are you sure you want to delete ${meeting.title}?`)) {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`http://127.0.0.1:8000/api/meetings/${meeting.id}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (!response.ok) {
          throw new Error('Failed to delete meeting');
        }
        setMeetings(meetings.filter((u) => u.id !== meeting.id));
      } catch (error) {
        console.error('Error deleting meeting:', error);
      }
    }
  };

  const handleSaveMeeting = async (meeting) => {
    const token = localStorage.getItem('token');
    if (!token) {
      window.location.href = '/login';
      return;
    }

    try {
      meeting.participant_id = meeting.participant_id.join(',');
      let response;
      if (modal.action === "edit") {
        response = await fetch(`http://127.0.0.1:8000/api/meetings/${meeting.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(meeting),
        });
        if (!response.ok) {
          throw new Error('Failed to update meeting');
        }
        setMeetings(meetings.map((u) => (u.id === meeting.id ? meeting : u)));
      } else if (modal.action === "add") {
        response = await fetch(`http://127.0.0.1:8000/api/meetings`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(meeting),
        });

        if (!response.ok) {
          throw new Error('Failed to create meeting');
        }

        const newMeeting = await response.json();
        setMeetings([...meetings, newMeeting]);
      }

      setModal({ action: "", meeting: null });
    } catch (error) {
      console.error('Error saving meeting:', error);
    }
  };

  const handleChangeEntriesPerPage = (e) => {
    setEntriesPerPage(Number(e.target.value));
    setCurrentPage(1);
  };

  const paginatedMeetings = filter.slice(
    (currentPage - 1) * entriesPerPage,
    currentPage * entriesPerPage
  );

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      window.location.href = '/login';
      return;
    }

    async function fetchProjects() {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/projects/datas', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        const result = await response.json();
        setProjects(result); 
      } catch (error) {
        console.error('Error fetching projects:', error);
      }
    }

    const fetchMeetings = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/meetings/datas', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        const data = await response.json();
        setMeetings(data);
      } catch (error) {
        console.error('Error fetching meetings:', error);
      }
    };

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

    fetchProjects();
    fetchMeetings();
    fetchUsers();
  }, []);

  return (
    <main className="h-full overflow-y-auto bg-gray-50">
      <div className="container grid px-6 mx-auto">
        <div className="my-6 flex justify-between items-center">
          <h2 className="text-2xl font-semibold text-gray-700">Tabel Meetings</h2>
          <button
            onClick={handleAddMeeting}
            className="add-button px-4 py-2 text-sm font-medium text-white transition-colors duration-150 bg-orange-500 border border-transparent rounded-lg active:bg-orange-500 hover:bg-orange-600 focus:outline-none focus:shadow-outline-purple"
          >
            Add Meeting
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
                      <col className="w-[61.9583px]" />
                      <col className="w-[107.531px]" />
                      <col className="w-[83.6458px]" />
                      <col className="w-[140.979px]" />
                      <col className="w-[82.4688px]" />
                      <col className="w-[139.312px]" />
                      <col className="w-[80.8854px]" />
                      <col className="w-[123.99px]" />
                      <col className="w-[101.229px]" />
                    </colgroup>
                    <thead>
                      <tr className="text-xs font-semibold tracking-wide text-left text-gray-600 uppercase border-b bg-gray-50">
                        <th className="cursor-pointer relative pr-[30px] text-center p-[10px] border-b-[1px] border-gray-600 font-bold">
                          ID
                        </th>
                        <th className="cursor-pointer relative pr-[30px] text-center p-[10px] border-b-[1px] border-gray-600 font-bold">
                          PROJECT
                        </th>
                        <th className="cursor-pointer relative pr-[30px] text-center p-[10px] border-b-[1px] border-gray-600 font-bold">
                          TITLE
                        </th>
                        <th className="cursor-pointer relative pr-[30px] text-center p-[10px] border-b-[1px] border-gray-600 font-bold">
                          DESCRIPTION
                        </th>
                        <th className="cursor-pointer relative pr-[30px] text-center p-[10px] border-b-[1px] border-gray-600 font-bold">
                          DATE
                        </th>
                        <th className="cursor-pointer relative pr-[30px] text-center p-[10px] border-b-[1px] border-gray-600 font-bold">
                          PARTICIPANTS
                        </th>
                        <th className="cursor-pointer relative pr-[30px] text-center p-[10px] border-b-[1px] border-gray-600 font-bold">
                          TYPE
                        </th>
                        <th className="cursor-pointer relative pr-[30px] text-center p-[10px] border-b-[1px] border-gray-600 font-bold">
                          URL/PLACE
                        </th>
                        <th className="cursor-pointer relative pr-[30px] text-center p-[10px] border-b-[1px] border-gray-600 font-bold">
                          ACTION
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y text-xs text-gray-600">
                      {paginatedMeetings.map((p) => (
                        <tr key={p.id} className="h-10">
                          <td className="text-center py-[8px] px-[10px]">{p.id}</td>
                          <td className="text-center py-[8px] px-[10px]">{p.project ? p.project.project_name : 'No Project'}</td>
                          <td className="text-center py-[8px] px-[10px]">{p.title}</td>
                          <td className="text-center py-[8px] px-[10px]">{p.description}</td>
                          <td className="text-center py-[8px] px-[10px]">{p.date}</td>
                          <td className="text-center py-[8px] px-[10px]">
                            {p.participants?.map((participant) => participant.user.name).join(', ')}
                          </td>
                          <td className="text-center py-[8px] px-[10px]">{p.type}</td>
                          <td className="text-center py-[8px] px-[10px]">{p.url}{p.place}</td>
                          <td className="text-center py-[8px] px-[10px]">
                            <div className="btn-group flex gap-6 justify-center">
                              <button
                                onClick={() => handleShowMeeting(p)}
                                className="px-4 py-2 inline-block text-sm font-medium text-white transition-colors duration-150 bg-green-600 border border-transparent rounded-lg active:bg-green-600 hover:bg-green-700 focus:outline-none focus:shadow-outline-purple"
                              >
                                Show
                              </button>
                              <button
                                onClick={() => handleEditMeeting(p)}
                                className="px-4 py-2 inline-block text-sm font-medium text-white transition-colors duration-150 bg-blue-600 border border-transparent rounded-lg active:bg-blue-600 hover:bg-blue-700 focus:outline-none focus:shadow-outline-purple"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => handleDeleteMeeting(p)}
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
                    Showing {paginatedMeetings.length} of {filter.length} entries
                  </p>
                </div>
                <div className="flex items-center gap-5">
                  <FaAngleDoubleLeft className="cursor-pointer text-gray-300" onClick={() => setCurrentPage(1)} />
                  <FaAngleLeft className="cursor-pointer text-gray-300" onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} />
                  <button className="px-2 py-1 bg-gray-300 bg-white">{currentPage}</button>
                  <FaAngleRight className="cursor-pointer text-gray-300" onClick={() => setCurrentPage(prev => Math.min(prev + 1, Math.ceil(filter.length / entriesPerPage)))} />
                  <FaAngleDoubleRight className="cursor-pointer text-gray-300" onClick={() => setCurrentPage(Math.ceil(filter.length / entriesPerPage))} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {modal.action && (
        <MeetingModal
          action={modal.action}
          meeting={modal.meeting}
          projects={projects}
          users={users}
          onClose={() => setModal({ action: "", meeting: null })}
          onSave={handleSaveMeeting}
        />
      )}
    </main>
  );
}


function MeetingModal({ action, meeting, projects, users, onClose, onSave }) {
  const [formData, setFormData] = useState(
    meeting || {
      title: "",
      description: "",
      date: "",
      project_meeting: "",
      participant: "",
      type: "",
      url: "",
      participant_id: "",
    }
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleCheckboxChange = (event) => {
    const { value, checked } = event.target;
    setFormData((prevData) => {
      const participant_id = checked
        ? [...prevData.participant_id, value]
        : prevData.participant_id.filter((id) => id !== value);
      return { ...prevData, participant_id };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-[90%] md:w-[50%]">
        <h2 className="text-xl font-bold mb-4">
          {action === "add" ? "Add Meeting" : action === "edit" ? "Edit Meeting" : "View Meeting"}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              disabled={action === "show"}
              placeholder="Title"
              className="p-2 border rounded"
            />
            <input
              name="description"
              value={formData.description}
              onChange={handleChange}
              disabled={action === "show"}
              placeholder="Description"
              className="p-2 border rounded"
            />
            <input
              name="date"
              type="date"
              value={formData.date}
              onChange={handleChange}
              disabled={action === "show"}
              placeholder="Date"
              className="p-2 border rounded"
            />
            <select
              name="project_meeting"
              value={formData.project_meeting}
              onChange={handleChange}
              disabled={action === "show"}
              className="p-2 border rounded"
            >
              <option value="" disabled>
                Project Name
              </option>
              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.project_name}
                </option>
              ))}
            </select>
            <div className="p-2 border rounded">
              <p>Participant:</p>
              {users.map((user) => (
                <label key={user.id} className="block">
                  <input
                    type="checkbox"
                    value={user.id}
                    checked={formData.participant_id.includes(user.id)}
                    onChange={handleCheckboxChange}
                    disabled={action === "show"}
                  />
                  {user.name}
                </label>
              ))}
            </div>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              disabled={action === "show"}
              className="p-2 border rounded"
            >
              <option value="" disabled>
                Type
              </option>
              <option value="online">Online</option>
              <option value="offline">Offline</option>
            </select>
            <input
              name="url"
              value={formData.url}
              onChange={handleChange}
              disabled={action === "show"}
              placeholder="Url"
              className="p-2 border rounded"
            />
            <input
              name="place"
              value={formData.place}
              onChange={handleChange}
              disabled={action === "show"}
              placeholder="Place"
              className="p-2 border rounded"
            />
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

