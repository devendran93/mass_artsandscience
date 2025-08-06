import { useState } from "react";
import { HomeIcon, UsersIcon, CogIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import { ListBulletIcon, PhotoIcon, DocumentTextIcon, BriefcaseIcon, InboxIcon } from "@heroicons/react/24/outline";


const iconMap = {
  Slider: <ListBulletIcon className="w-8 h-8 text-blue-600" />,
  "Government Orders": <DocumentTextIcon className="w-8 h-8 text-green-600" />,
  Recruiters: <BriefcaseIcon className="w-8 h-8 text-purple-600" />,
  Grievances: <InboxIcon className="w-8 h-8 text-red-600" />,
  Gallery: <PhotoIcon className="w-8 h-8 text-yellow-600" />,
};


const Sidebar = ({ setPage }) => {
  const menuItems = [
    { name: "Dashboard", icon: <HomeIcon className="w-6 h-6" />, page: "dashboard" },
    { name: "Users", icon: <UsersIcon className="w-6 h-6" />, page: "users" },
    { name: "Settings", icon: <CogIcon className="w-6 h-6" />, page: "settings" },
  ];

  return (
    <aside className="w-64 bg-gray-900 text-white h-screen p-5">
      <h2 className="text-xl font-bold mb-5">Admin Panel</h2>
      <ul>
        {menuItems.map((item) => (
          <li
            key={item.name}
            className="flex items-center gap-2 p-3 hover:bg-gray-700 rounded cursor-pointer"
            onClick={() => setPage(item.page)}
          >
            {item.icon}
            {item.name}
          </li>
        ))}
      </ul>
    </aside>
  );
};

const Navbar = () => (
  <div className="bg-gray-800 text-white p-4 flex justify-between">
    <span>Dashboard</span>
    <button className="bg-red-500 px-3 py-1 rounded">Logout</button>
  </div>
);

// Clickable Card Component
const Card = ({ title, onClick }) => (
  <div
    className="bg-white shadow-md rounded-lg p-5 w-full md:w-1/3 cursor-pointer hover:shadow-lg hover:scale-105 transition-all duration-300 flex justify-between items-center"
    onClick={onClick}
  >
    <div className="flex items-center gap-3">
      {iconMap[title]}
      <h2 className="text-xl font-bold">{title}</h2>
    </div>
    <ArrowRightIcon className="w-6 h-6 text-gray-600" />
  </div>
);

const Dashboard = () => {
  const [page, setPage] = useState("dashboard");

  return (
    <div className="flex">
      <Sidebar setPage={setPage} />
      <div className="flex-1 bg-gray-100 min-h-screen">
        <Navbar />
        <div className="p-5">
          {page === "dashboard" && (
            <>
              <h1 className="text-2xl font-bold mb-4">Welcome to the Dashboard</h1>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card title="Slider" onClick={() => setPage("slider")} />
                <Card title="Government Orders" onClick={() => setPage("gov_orders")} />
                <Card title="Recruiters" onClick={() => setPage("recruiters")} />
                <Card title="Grievances" onClick={() => setPage("grievances")} />
                <Card title="Gallery" onClick={() => setPage("gallery")} />
              </div>
            </>
          )}

          {/* Different Sections */}
          {page === "slider" && <h1 className="text-2xl font-bold">Slider Management</h1>}
          {page === "gov_orders" && <h1 className="text-2xl font-bold">Government Orders</h1>}
          {page === "recruiters" && <h1 className="text-2xl font-bold">Recruiters</h1>}
          {page === "grievances" && <h1 className="text-2xl font-bold">Grievances</h1>}
          {page === "gallery" && <h1 className="text-2xl font-bold">Gallery</h1>}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
