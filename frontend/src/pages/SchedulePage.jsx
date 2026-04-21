/* eslint-disable react/prop-types */
import { useEffect, useState, useCallback } from "react";
import { FaAngleDoubleRight, FaAngleRight, FaAngleDoubleLeft, FaAngleLeft } from "react-icons/fa";
import { Link } from "react-router-dom";
import dayjs from 'dayjs';

function Calendar() {
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [statuses, setStatuses] = useState({});

  const months = [
    "January", "February", "March", "April", "May", "June", 
    "July", "August", "September", "October", "November", "December"
  ];

  const daysInMonth = (month, year) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (month, year) => new Date(year, month, 1).getDay();

  const statusColors = {
    libur: 'bg-red-500 text-white',
    full_time: 'bg-green-500 text-white',
    pagi: 'bg-yellow-500 text-white',
    siang: 'bg-orange-500 text-white',
  };

  const fetchScheduleDetails = useCallback(async (year) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        window.location.href = '/login';
        return;
      }

      const response = await fetch(`http://127.0.0.1:8000/api/sdetails/yearly?year=${year}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        const fetchedStatuses = data.reduce((acc, item) => {
          acc[item.date] = item.status; // Assuming the API returns status names like 'holiday', 'full_time', etc.
          return acc;
        }, {});
        setStatuses(fetchedStatuses);
      } else {
        throw new Error('Failed to fetch schedule details');
      }
    } catch (error) {
      console.error('Error fetching schedule details', error);
    }
  }, []);

  useEffect(() => {
    fetchScheduleDetails(currentYear);
  }, [fetchScheduleDetails, currentYear]);

  const handlePreviousMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const renderDaysOfWeek = () => {
    const days = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
    return days.map((day, index) => (
      <div key={index} className="text-center font-semibold">
        {day}
      </div>
    ));
  };

  const renderCalendarDays = () => {
    const daysInCurrentMonth = daysInMonth(currentMonth, currentYear);
    const firstDayIndex = firstDayOfMonth(currentMonth, currentYear);

    const emptySlots = Array(firstDayIndex).fill(null);
    const monthDays = Array.from({ length: daysInCurrentMonth }, (_, day) => day + 1);
    const calendarDays = [...emptySlots, ...monthDays];

    return calendarDays.map((day, index) => {
      const dateString = day ? dayjs(new Date(currentYear, currentMonth, day)).format('YYYY-MM-DD') : '';
      const statusClass = statuses[dateString] ? statusColors[statuses[dateString]] : '';

      return (
        <div
          key={index}
          className={`p-2 border rounded ${day ? statusClass : "bg-transparent"}`}
        >
          {day || ""}
        </div>
      );
    });
  };

  return (
    <div className="p-4 bg-white rounded shadow w-140">
      <div className="flex justify-between items-center mb-4">
        <button 
          onClick={handlePreviousMonth} 
          className="px-2 py-1 bg-gray-300 text-black rounded"
        >
          &lt;
        </button>
        <h2 className="text-lg font-semibold">
          {months[currentMonth]} {currentYear}
        </h2>
        <button 
          onClick={handleNextMonth} 
          className="px-2 py-1 bg-gray-300 text-black rounded"
        >
          &gt;
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1">
        {renderDaysOfWeek()}
        {renderCalendarDays()}
      </div>
    </div>
  );
}

function CalendarModal({ onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-[90%] md:w-[50%]">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Calendar</h2>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 text-black rounded"
          >
            Close
          </button>
        </div>
        <Calendar />
      </div>
    </div>
  );
}




// /* eslint-disable react/prop-types */
// import { useEffect, useState } from "react";
// import { FaAngleDoubleRight, FaAngleRight, FaAngleDoubleLeft, FaAngleLeft } from "react-icons/fa";
// import { Link } from "react-router-dom";

export default function SchedulePage() {
  const [keyword, setKeyword] = useState("");
  const [schedules, setSchedules] = useState([]);
  const [modal, setModal] = useState({ action: "", schedule: null });
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [showCalendarModal, setShowCalendarModal] = useState(false);

  const filter = schedules.filter(
    (schedule) =>
      schedule.name.toLowerCase().includes(keyword.toLowerCase()) ||
      schedule.effective_date.toLowerCase().includes(keyword.toLowerCase())
  );

  const handleAdd = () => {
    setModal({ action: "add", schedule: null });
  };

  const handleEdit = (schedule) => {
    setModal({ action: "edit", schedule });
  };

  const handleDelete = async (schedule) => {
    if (window.confirm(`Are you sure you want to delete ${schedule.name}?`)) {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`http://127.0.0.1:8000/api/schedules/${schedule.id}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (!response.ok) {
          throw new Error('Failed to delete schedule');
        }
        setSchedules(schedules.filter((s) => s.id !== schedule.id));
      } catch (error) {
        console.error('Error deleting schedule:', error);
      }
      
    }
  };

  const handleSave = async (schedule) => {
    const token = localStorage.getItem('token');
    if (!token) {
      window.location.href = '/login';
      return;
    }

    try {
      let response;
      if (modal.action === "edit") {
        response = await fetch(`http://127.0.0.1:8000/api/schedules/${schedule.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(schedule),
        });
        if (!response.ok) {
          const errorText = await response.text();
          console.error('Error response text:', errorText);
          throw new Error(errorText || 'Failed to update location');
        }

      setSchedules(schedules.map((s) => (s.id === schedule.id ? schedule : s)));
    } else {

      response = await fetch('http://127.0.0.1:8000/api/schedules', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(schedule),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Error response text:', errorText);
        throw new Error(errorText || 'Failed to create schedule');
      }
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.indexOf('application/json') !== -1) {
        const newSchedule = await response.json();
        setSchedules([...schedules, newSchedule]);
      } else {
        const responseText = await response.text();
        console.error('Unexpected non-JSON response text:', responseText);
        throw new Error('Unexpected non-JSON response');
      }
    }
    setModal({ action: "", schedule: null });
    } catch (error) {
      console.error('Error saving schedule:', error);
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

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      // Redirect to login page if token does not exist
      window.location.href = '/login';
      return;
    }

    async function fetchSchedules() {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/schedules/datas', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        const result = await response.json();
        setSchedules(result);
      } catch (error) {
        console.error('Error fetching locations:', error);
        if (error.response && error.response.status === 401) {
          window.location.href = '/login';
        }
      }
    }
    fetchSchedules();
  }, []);

  return (
    <main className="h-full overflow-y-auto bg-gray-50">
      <div className="container grid px-6 mx-auto">
        <div className="my-6 flex justify-between items-center">
          <h2 className="text-2xl font-semibold text-gray-700">Tabel Schedule</h2>
          <button
            onClick={handleAdd}
            className="add-button px-4 py-2 text-sm font-medium text-white transition-colors duration-150 bg-orange-500 border border-transparent rounded-lg active:bg-orange-500 hover:bg-orange-600 focus:outline-none focus:shadow-outline-purple"
          >
            Add Schedule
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
                      <col className="w-[89.7917px]" />
                      <col className="w-[212.781px]" />
                      <col className="w-[199.552px]" />
                      <col className="w-[395.875px]" />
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
                          EFFECTIVE DATE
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
                          <td className="text-center py-[8px] px-[10px]">{s.name}</td>
                          <td className="text-center py-[8px] px-[10px]">{s.effective_date}</td>
                          <td className="text-center py-[8px] px-[10px]">
                            <div className="btn-group flex gap-6 justify-center">
                              <button
                                onClick={() => handleEdit(s)}
                                className="px-4 py-2 inline-block text-sm font-medium text-white transition-colors duration-150 bg-blue-600 border border-transparent rounded-lg active:bg-blue-600 hover:bg-blue-700 focus:outline-none focus:shadow-outline-purple"
                              >
                                Edit
                              </button>
                              <Link
                                to={"/admin/detail-schedule"}
                                onClick={() => localStorage.setItem('detail', JSON.stringify(s))}
                                className="show-button px-4 py-2 inline-block text-sm font-medium text-white transition-colors duration-150 bg-purple-600 border border-transparent rounded-lg active:bg-purple-600 hover:bg-purple-700 focus:outline-none focus:shadow-outline-purple"
                              >
                                Show
                              </Link>
                              <button
                                onClick={() => handleDelete(s)}
                                className="px-4 py-2 inline-block text-sm font-medium text-white transition-colors duration-150 bg-red-600 border border-transparent rounded-lg active:bg-red-600 hover:bg-red-700 focus:outline-none focus:shadow-outline-purple"
                              >
                                Delete
                              </button>
                              <button
                                onClick={() => setShowCalendarModal(true)}
                                className="px-4 py-2 inline-block text-sm font-medium text-white transition-colors duration-150 bg-green-600 border border-transparent rounded-lg active:bg-green-600 hover:bg-green-700 focus:outline-none focus:shadow-outline-green"
                              >
                                Show Calendar
                              </button>
                              {showCalendarModal && <CalendarModal onClose={() => setShowCalendarModal(false)} />}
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
        />
      )}
    </main>
  );
}

function ScheduleModal({ action, schedule, onClose, onSave }) {
  const [formData, setFormData] = useState(
    schedule || {
      name: "",
      effective_date: "",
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
          {action === "add" ? "Add Schedule" : "Edit Schedule"}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              disabled={action === "show"}
              placeholder="Name"
              className="p-2 border rounded"
            />
            <input
              name="effective_date"
              value={formData.effective_date}
              onChange={handleChange}
              disabled={action === "show"}
              placeholder="Effective Date"
              type="date"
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
