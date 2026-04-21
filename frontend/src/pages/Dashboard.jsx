import React, { useState, useEffect } from 'react';
import { Doughnut, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
} from "chart.js";
import { FaUsers, FaFileCode, FaClipboardList, FaClipboardCheck } from "react-icons/fa";

ChartJS.register(ArcElement, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

export default function Dashboard() {

  const [totalUsers, setTotalUsers] = useState(0);
  const [genderCounts, setGenderCounts] = useState({ man: 0, woman: 0 });
  const [projectCounts, setProjectCounts] = useState({ planing: 0, ongoing: 0, done: 0 });

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      window.location.href = '/login';
      return;
    }
  
    async function fetchTotalUsers() {
      try {
        const response = await fetch('http://http://127.0.0.1:8000//api/users/count', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
  
        const result = await response.json();
        setTotalUsers(result.count);
      } catch (error) {
        console.error('Error fetching total users:', error);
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
  
        const users = await response.json();
        const genderCounts = users.reduce((acc, user) => {
          if (user.gender === 'man') {
            acc.man += 1;
          } else if (user.gender === 'woman') {
            acc.woman += 1;
          }
          return acc;
        }, { man: 0, woman: 0 });
  
        setGenderCounts(genderCounts);
      } catch (error) {
        console.error('Error fetching total users:', error);
        if (error.response && error.response.status === 401) {
          window.location.href = '/login';
        }
      }
    }
  
    async function fetchProjects() {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/projects/datas', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
  
        const projects = await response.json();
        const projectCounts = projects.reduce((data, project) => {
          if (project.status === 'planing') {
            data.planing += 1;
          } else if (project.status === 'ongoing') {
            data.ongoing += 1;
          } else if (project.status === 'done') {
            data.done += 1;
          }
  
          // Parse the month from the deadline
          const month = new Date(project.deadline).getMonth();
          data.monthlyProjects[month] += 1;
  
          return data;
        }, { planing: 0, ongoing: 0, done: 0, monthlyProjects: new Array(12).fill(0) });
  
        setProjectCounts(projectCounts);
        setMonthlyProjects(projectCounts.monthlyProjects);
      } catch (error) {
        console.error('Error fetching total users:', error);
        if (error.response && error.response.status === 401) {
          window.location.href = '/login';
        }
      }
    }
  
    fetchTotalUsers();
    fetchUsers();
    fetchProjects();
  }, []);
  
  const [monthlyProjects, setMonthlyProjects] = useState(new Array(12).fill(0));

  const doughnutData = {
    labels: ["Man", "Woman"],
    datasets: [
      {
        label: "Total users by gender",
        data: [genderCounts.man, genderCounts.woman],
        backgroundColor: ["#0000FF", "#FFC0CB"],
        hoverBackgroundColor: ["#00008B", "#FF69B4"],
      },
    ],
  };

  const barData = {
    labels: [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ],
    datasets: [
      {
        label: "Total Projects",
        backgroundColor: "#20c997",
        borderColor: "#20c997",
        borderWidth: 1,
        hoverBackgroundColor: "#17a2b8",
        hoverBorderColor: "#17a2b8",
        data: monthlyProjects,
      },
    ],
  };

  return (
    <main className="h-full overflow-y-auto bg-gray-50">
      <div className="container mx-auto px-6 py-6">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Dashboard</h2>
        <div className="grid gap-6 mb-8 md:grid-cols-2 xl:grid-cols-4">
          <div className="flex items-center p-4 bg-white rounded-lg shadow-lg border-2 border-gray-100">
            <div className="p-3 mr-4 text-orange-500 bg-orange-100 rounded-full">
              <FaUsers />
            </div>
            <div>
              <p className="mb-2 text-sm font-medium text-gray-600">Total users</p>
              <p className="text-lg font-semibold text-gray-700">{totalUsers}</p>
            </div>
          </div>

          <div className="flex items-center p-4 bg-white rounded-lg shadow-lg border-2 border-gray-100">
            <div className="p-3 mr-4 text-green-500 bg-green-100 rounded-full">
              <FaClipboardList />
            </div>
            <div>
              <p className="mb-2 text-sm font-medium text-gray-600">Project planning</p>
              <p className="text-lg font-semibold text-gray-700">{projectCounts.planing}</p>
            </div>
          </div>

          <div className="flex items-center p-4 bg-white rounded-lg shadow-lg border-2 border-gray-100">
            <div className="p-3 mr-4 text-blue-500 bg-blue-100 rounded-full">
              <FaFileCode />
            </div>
            <div>
              <p className="mb-2 text-sm font-medium text-gray-600">Project Ongoing</p>
              <p className="text-lg font-semibold text-gray-700">{projectCounts.ongoing}</p>
            </div>
          </div>

          <div className="flex items-center p-4 bg-white rounded-lg shadow-lg border-2 border-gray-100">
            <div className="p-3 mr-4 text-teal-500 bg-teal-100 rounded-full">
              <FaClipboardCheck />
            </div>
            <div>
              <p className="mb-2 text-sm font-medium text-gray-600">Project done</p>
              <p className="text-lg font-semibold text-gray-700">{projectCounts.done}</p>
            </div>
          </div>
        </div>

        <h2 className="text-2xl font-semibold text-gray-700 mb-4 mt-10">Chart</h2>
        <div className="flex gap-6">
          <div className="w-1/3 p-4 bg-white rounded-lg shadow-lg border-2 border-gray-100">
            <h4 className="mb-4 font-semibold text-gray-800">Total users by gender</h4>
            <div className="relative h-64">
              <Doughnut data={doughnutData} />
            </div>
          </div>

          <div className="w-2/3 p-4 bg-white rounded-lg shadow-lg border-2 border-gray-100">
            <h4 className="mb-4 font-semibold text-gray-800">Number of Projects Per Month</h4>
            <div className="w-full">
              <Bar
                data={barData}
                className="h-full"
                options={{
                  scales: {
                    y: {
                      beginAtZero: true,
                    },
                  },
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
