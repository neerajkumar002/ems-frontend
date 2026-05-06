import React from "react";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md">
        <div className="p-4 text-xl font-bold border-b">My Dashboard</div>
        <nav className="p-4 space-y-2">
          <a href="#" className="block p-2 rounded hover:bg-gray-200">
            Dashboard
          </a>
          <a href="#" className="block p-2 rounded hover:bg-gray-200">
            Employees
          </a>
          <a href="#" className="block p-2 rounded hover:bg-gray-200">
            HR
          </a>
          <a href="#" className="block p-2 rounded hover:bg-gray-200">
            Settings
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1">
        {/* Header */}
        <header className="bg-white shadow p-4 flex justify-between items-center">
          <h1 className="text-xl font-semibold">Dashboard</h1>
          <div>
            <button className="bg-blue-500 text-white px-4 py-2 rounded mr-1.5">
              Add Employee
            </button>
            <button className="bg-red-500 text-white px-4 py-2 rounded">
              Logout
            </button>
          </div>
        </header>

        {/* Cards */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded shadow">
            <h2 className="text-gray-500">Total Employees</h2>
            <p className="text-2xl font-bold">120</p>
          </div>
          <div className="bg-white p-4 rounded shadow">
            <h2 className="text-gray-500">Total HR</h2>
            <p className="text-2xl font-bold">5</p>
          </div>
          <div className="bg-white p-4 rounded shadow">
            <h2 className="text-gray-500">Active Users</h2>
            <p className="text-2xl font-bold">98</p>
          </div>
        </div>

        {/* Table */}
        <div className="p-6">
          <div className="bg-white rounded shadow">
            <div className="p-4 border-b font-semibold">Recent Employees</div>
            <table className="w-full text-left">
              <thead>
                <tr className="border-b">
                  <th className="p-3">Name</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Role</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">John Doe</td>
                  <td className="p-3">john@example.com</td>
                  <td className="p-3">Employee</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Jane Smith</td>
                  <td className="p-3">jane@example.com</td>
                  <td className="p-3">HR</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
