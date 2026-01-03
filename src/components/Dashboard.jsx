import React, { Component } from "react";
import Sidebar from "./Sidebar";

class Dashboard extends Component {
  render() {
    return (
        <>
        <Sidebar />
      <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-600">Total Patients</h3>
          <p className="text-3xl font-bold text-blue-600">1,250</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-600">Doctors</h3>
          <p className="text-3xl font-bold text-green-600">85</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-600">Appointments</h3>
          <p className="text-3xl font-bold text-purple-600">320</p>
        </div>

      </div>
      </>
    );
  }
}

export default Dashboard;
