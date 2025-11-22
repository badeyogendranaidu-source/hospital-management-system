"use client";
import { useEffect, useState } from "react";

export default function StaffAnalytics() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    async function fetchData() {
      const res = await fetch("http://localhost:5000/api/staff-analytics/overview");
      const json = await res.json();
      setData(json);
    }
    fetchData();
  }, []);

  if (!data) return <p className="p-5 text-lg">Loading Staff Analytics...</p>;

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Staff Analytics</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold">Total Staff</h2>
          <p className="text-4xl font-bold mt-2">{data.totalStaff}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold">Active Staff</h2>
          <p className="text-4xl font-bold mt-2 text-green-600">{data.activeStaff}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold">Roles Count</h2>
          <p className="text-4xl font-bold mt-2 text-blue-600">{data.roles.length}</p>
        </div>

      </div>

      {/* Roles Table */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-2xl font-semibold mb-4">Staff Count By Role</h2>

        <table className="w-full border">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-3 border text-left">Role</th>
              <th className="p-3 border text-left">Count</th>
            </tr>
          </thead>

          <tbody>
            {data.roles.map((role: any, idx: number) => (
              <tr key={idx}>
                <td className="p-3 border">{role.role}</td>
                <td className="p-3 border">{role.count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}
