import { useState } from "react";
import { Link } from "react-router-dom";
import { BiHome } from "react-icons/bi";
import { HiOutlineUsers } from "react-icons/hi2";
import { LuClipboardList } from "react-icons/lu";
import { FaHeadphonesSimple, FaUserClock } from "react-icons/fa6";
import { IoMailUnreadOutline } from "react-icons/io5";
import { SlLocationPin } from "react-icons/sl";
import { MdOutlineCalendarMonth } from "react-icons/md";
import { GrOrganization, GrUserExpert } from "react-icons/gr";
import { FaBusinessTime } from "react-icons/fa6";

export default function SideBar() {
  const [isShiftOpen, setIsShiftOpen] = useState(false);

  const toggleShiftDropdown = () => {
    setIsShiftOpen(!isShiftOpen);
  };

  return (
    <aside className="z-20 hidden w-64 overflow-y-auto bg-white md:block flex-shrink-0">
      <div className="py-4 text-gray-500">
        <button className="ml-6 text-lg font-bold text-gray-800 block">
          <img src="https://msib6.sigarda.com/assets/img/logo.png" alt="" className="w-44" />
        </button>
        <ul className="mt-6">
          <li className="relative px-6 py-3">
            <Link
              to={"/admin"}
              className="inline-flex items-center w-full text-sm font-semibold transition-colors duration-150 hover:text-gray-800"
            >
              <BiHome size={20} />
              <span className="ml-4">Dashboard</span>
            </Link>
          </li>
          <li className="relative px-6 py-3">
            <Link
              to={"/admin/user"}
              className="inline-flex items-center w-full text-sm font-semibold transition-colors duration-150 hover:text-gray-800"
            >
              <HiOutlineUsers size={20} />
              <span className="ml-4">User</span>
            </Link>
          </li>
          <li className="relative px-6 py-3">
            <Link
              to={"/admin/project"}
              className="inline-flex items-center w-full text-sm font-semibold transition-colors duration-150 hover:text-gray-800"
            >
              <LuClipboardList size={20} />
              <span className="ml-4">Project</span>
            </Link>
          </li>
          <li className="relative px-6 py-3">
            <Link
              to={"/admin/meeting"}
              className="inline-flex items-center w-full text-sm font-semibold transition-colors duration-150 hover:text-gray-800"
            >
              <FaHeadphonesSimple size={20} />
              <span className="ml-4">Meeting</span>
            </Link>
          </li>
          <li className="relative px-6 py-3">
            <Link
              to={"/admin/notification"}
              className="inline-flex items-center w-full text-sm font-semibold transition-colors duration-150 hover:text-gray-800"
            >
              <IoMailUnreadOutline size={20} />
              <span className="ml-4">Notification</span>
            </Link>
          </li>
          <li className="relative px-6 py-3">
            <Link
              to={"/admin/company"}
              className="inline-flex items-center w-full text-sm font-semibold transition-colors duration-150 hover:text-gray-800"
            >
              <GrOrganization size={20} />
              <span className="ml-4">Company Name</span>
            </Link>
          </li>
          <li className="relative px-6 py-3">
            <Link
              to={"/admin/location"}
              className="inline-flex items-center w-full text-sm font-semibold transition-colors duration-150 hover:text-gray-800"
            >
              <SlLocationPin size={20} />
              <span className="ml-4">Location</span>
            </Link>
          </li>
          <li className="relative px-6 py-3">
            <Link
              to={"/admin/schedule"}
              className="inline-flex items-center w-full text-sm font-semibold transition-colors duration-150 hover:text-gray-800"
            >
              <MdOutlineCalendarMonth size={20} />
              <span className="ml-4">Schedule</span>
            </Link>
          </li>
          <li className="relative px-6 py-3">
            <Link
              to={"/admin/scehdule-user"}
              className="inline-flex items-center w-full text-sm font-semibold transition-colors duration-150 hover:text-gray-800"
            >
              <MdOutlineCalendarMonth size={20} />
              <span className="ml-4">Schedule User</span>
            </Link>
          </li>
          <li className="relative px-6 py-3">
            <button
              onClick={toggleShiftDropdown}
              className="inline-flex items-center w-full text-sm font-semibold transition-colors duration-150 hover:text-gray-800"
            >
              <FaUserClock size={20} />
              <span className="ml-4">Shift</span>
            </button>
            {isShiftOpen && (
              <ul className="mt-2 space-y-2">
                <li>
                  <Link
                    to={"/admin/employee-shift"}
                    className="flex items-center w-full px-6 py-2 text-sm font-semibold transition-colors duration-150 hover:text-gray-800"
                  >
                    <FaUserClock size={20} />
                    <span className="ml-4">Employee Shift</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to={"/admin/shift-change-request"}
                    className="flex items-center w-full px-6 py-2 text-sm font-semibold transition-colors duration-150 hover:text-gray-800"
                  >
                    <FaBusinessTime size={20} />
                    <span className="ml-4">Shift Change Request</span>
                  </Link>
                </li>
              </ul>
            )}
          </li>
        </ul>
      </div>
    </aside>
  );
}
