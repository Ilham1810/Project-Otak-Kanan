import { useState } from "react";

function Calendar() {
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  const months = [
    "January", "February", "March", "April", "May", "June", 
    "July", "August", "September", "October", "November", "December"
  ];

  const daysInMonth = (month, year) => new Date(year, month + 1, 0).getDate();

  const renderCalendar = () => {
    return months.map((month, monthIndex) => (
      <div key={monthIndex} className="mb-8">
        <h3 className="text-xl font-semibold text-gray-700">{month}</h3>
        <div className="grid grid-cols-7 gap-1 text-center mt-2">
          {Array.from({ length: daysInMonth(monthIndex, currentYear) }, (_, day) => (
            <div
              key={day + 1}
              className="p-2 border rounded bg-gray-50 hover:bg-blue-100"
            >
              {day + 1}
            </div>
          ))}
        </div>
      </div>
    ));
  };

  return (
    <div className="p-4 bg-white rounded shadow">
      <div className="flex justify-between items-center mb-4">
        <button 
          onClick={() => setCurrentYear(currentYear - 1)} 
          className="px-4 py-2 bg-gray-300 text-black rounded"
        >
          Previous Year
        </button>
        <h2 className="text-2xl font-semibold">{currentYear}</h2>
        <button 
          onClick={() => setCurrentYear(currentYear + 1)} 
          className="px-4 py-2 bg-gray-300 text-black rounded"
        >
          Next Year
        </button>
      </div>
      {renderCalendar()}
    </div>
  );
}
