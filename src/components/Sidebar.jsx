import React, { Component } from "react";

class Sidebar extends Component {
  render() {
    return (
      <div className="w-64 bg-blue-800 text-white min-h-screen p-6">
        <h1 className="text-2xl font-bold mb-8">🏥 Hospital</h1>

        <ul className="space-y-4">
          <li className="hover:bg-blue-700 p-2 rounded">Dashboard</li>
          <li className="hover:bg-blue-700 p-2 rounded">Patients</li>
          <li className="hover:bg-blue-700 p-2 rounded">Doctors</li>
          <li className="hover:bg-blue-700 p-2 rounded">Appointments</li>
          <li className="hover:bg-blue-700 p-2 rounded">Reports</li>
        </ul>
      </div>
    );
  }
}

export default Sidebar;
