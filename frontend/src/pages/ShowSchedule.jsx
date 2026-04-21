import { useCallback, useEffect, useState } from 'react';
import dayjs from 'dayjs';

export default function ShowSchedule() {
  const [schedule, setSchedule] = useState({ id: null, name: 'Loading...', effective_date: '' });
  const [dates, setDates] = useState([]);
  const [statuses, setStatuses] = useState({});
  const [loading, setLoading] = useState(true);
  const [statusOptions, setStatusOptions] = useState([]);

  const fetchStatusOptions = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        window.location.href = '/login';
        return;
      }

      const response = await fetch('http://127.0.0.1:8000/api/shifts/datas', { // Adjust the API endpoint as needed
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setStatusOptions(data); // Assuming the API returns a list of shifts
      } else {
        throw new Error('Failed to fetch status options');
      }
    } catch (error) {
      console.error('Error fetching status options', error);
    }
  };

  const fetchScheduleDetails = useCallback(async (scheduleId, effectiveDate) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        window.location.href = '/login';
        return;
      }

      const response = await fetch(`http://127.0.0.1:8000/api/sdetails?schedule_id=${scheduleId}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        if (data.length > 0) {
          // Use the existing data
          const fetchedDates = data.map(item => item.date);
          const fetchedStatuses = data.reduce((acc, item) => {
            acc[item.date] = item.status_id; // Adjusted to store status_id
            return acc;
          }, {});
          setDates(fetchedDates);
          setStatuses(fetchedStatuses);
        } else {
          // Generate default dates if no data
          generateDates(effectiveDate);
        }
      } else {
        throw new Error('Failed to fetch schedule details');
      }
    } catch (error) {
      console.error('Error fetching schedule details', error);
      // Generate default dates in case of error
      generateDates(effectiveDate);
    }
    setLoading(false);
  }, []); // Add empty dependency array if it doesn't change

  useEffect(() => {
    fetchStatusOptions(); // Fetch status options when component mounts

    const fetchSchedule = async () => {
      const savedSchedule = localStorage.getItem('detail');
      if (savedSchedule) {
        try {
          const parsedSchedule = JSON.parse(savedSchedule);
          setSchedule(parsedSchedule);

          // Fetch existing schedule details
          await fetchScheduleDetails(parsedSchedule.id, parsedSchedule.effective_date);
        } catch (error) {
          console.error('Error parsing schedule from localStorage', error);
          setSchedule({ name: 'Error loading schedule' });
          setLoading(false);
        }
      } else {
        setSchedule({ name: 'No schedule found' });
        setLoading(false);
      }
    };

    fetchSchedule();
  }, [fetchScheduleDetails]);

  const generateDates = (startDate) => {
    const start = dayjs(startDate);
    const generatedDates = Array.from({ length: 7 }, (_, i) =>
      start.add(i, 'day').format('YYYY-MM-DD')
    );
    setDates(generatedDates);
  };

  const addRow = () => {
    setDates((prevDates) => {
      const lastDate = dayjs(prevDates[prevDates.length - 1]);
      const newDate = lastDate.add(1, 'day').format('YYYY-MM-DD');
      return [...prevDates, newDate];
    });
  };

  const removeRow = () => {
    setDates((prevDates) => {
      if (prevDates.length > 1) {
        return prevDates.slice(0, -1);
      }
      return prevDates;
    });
  };

  const handleStatusChange = (date, statusId) => {
    setStatuses((prevStatuses) => ({
      ...prevStatuses,
      [date]: statusId,
    }));
  };

  const uploadSchedule = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        window.location.href = '/login';
        return;
      }

      const scheduleFromLocalStorage = JSON.parse(localStorage.getItem('detail'));
      const scheduleId = scheduleFromLocalStorage?.id;

      const dataToSend = dates.map(date => ({
        schedule_id: scheduleId,
        date: date,
        status_id: statuses[date] || null, // Adjusted to send status_id
      }));

      const response = await fetch('http://127.0.0.1:8000/api/sdetails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ data: dataToSend }), // Wrap in a "data" key
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.log('Error Response:', errorData);
        alert(`Failed to upload schedule: ${errorData.message || 'Unknown error'}`);
        return;
      }

      alert('Schedule uploaded successfully');
    } catch (error) {
      console.error('Error uploading schedule', error);
      alert('Error uploading schedule');
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <main className="h-full overflow-y-auto bg-gray-50">
      <div className="container grid px-6 mx-auto pb-7">
        <div className="my-6 flex justify-between items-center">
          <h2 className="text-2xl font-semibold text-gray-700">
            {`Tabel ${schedule.name}`}
          </h2>
          <div>
            <button
              onClick={addRow}
              className="px-4 py-2 inline-block text-sm font-medium text-white transition-colors duration-150 bg-green-600 border border-transparent rounded-lg active:bg-green-600 hover:bg-green-700 focus:outline-none focus:shadow-outline-green"
            >
              Add Row
            </button>
            <button
              onClick={removeRow}
              className="px-4 py-2 ml-2 inline-block text-sm font-medium text-white transition-colors duration-150 bg-red-600 border border-transparent rounded-lg active:bg-red-600 hover:bg-red-700 focus:outline-none focus:shadow-outline-red"
            >
              Remove Row
            </button>
            <button
              onClick={uploadSchedule}
              className="px-4 py-2 ml-2 inline-block text-sm font-medium text-white transition-colors duration-150 bg-blue-600 border border-transparent rounded-lg active:bg-blue-600 hover:bg-blue-700 focus:outline-none focus:shadow-outline-blue"
            >
              Upload Schedule
            </button>
          </div>
        </div>
        <div className="w-full overflow-hidden rounded-lg shadow-lg bg-white">
          <div className="w-full overflow-x-auto bg-white p-4 space-y-6">
            {dates.map((date) => {
              const formattedDate = dayjs(date);
              const dayOfWeek = formattedDate.format('dddd');
              const displayDate = formattedDate.format('DD-MM-YYYY');

              return (
                <div key={date} className="flex items-center gap-6">
                  <p className="w-60">{`${dayOfWeek}, ${displayDate}`}</p>
                  <form className="flex items-center gap-6 my-auto">
                    <select
                      className="w-56 border-2 py-2 px-2 rounded-lg"
                      value={statuses[date] || ''}
                      onChange={(e) => handleStatusChange(date, e.target.value)}
                    >
                      <option value="">Select Status</option>
                      {statusOptions.map((status) => (
                        <option key={status.id} value={status.id}>
                          {status.name}
                        </option>
                      ))}
                    </select>
                  </form>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
