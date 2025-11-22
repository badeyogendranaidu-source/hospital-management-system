"use client";
import { useEffect, useState } from "react";
import { getStaffOverview } from "../../../services/staffAnalyticsService";


export default function StaffAnalyticsPage() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    async function load() {
      const result = await getStaffOverview();
      setData(result);
    }
    load();
  }, []);

  if (!data) return <p className="p-4">Loading staff analytics...</p>;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">Staff Analytics</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-blue-600 text-white rounded-xl shadow-md">
          <h2 className="text-lg font-semibold">Total Staff</h2>
          <p className="text-4xl font-bold mt-2">{data.totalStaff}</p>
        </div>

        <div className="p-6 bg-green-600 text-white rounded-xl shadow-md">
          <h2 className="text-lg font-semibold">Active Staff</h2>
          <p className="text-4xl font-bold mt-2">{data.activeStaff}</p>
        </div>

        <div className="p-6 bg-purple-600 text-white rounded-xl shadow-md">
          <h2 className="text-lg font-semibold">Roles Count</h2>
          <p className="text-4xl font-bold mt-2">{data.roles.length}</p>
        </div>
      </div>

      {/* Roles Table */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-2xl font-bold mb-4">Staff Count by Role</h2>

        <table className="w-full border">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-3 border text-left">Role</th>
              <th className="p-3 border text-left">Count</th>
            </tr>
          </thead>

          <tbody>
            {data.roles.map((r: any, i: number) => (
              <tr key={i}>
                <td className="p-3 border">{r.role}</td>
                <td className="p-3 border">{r.count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
