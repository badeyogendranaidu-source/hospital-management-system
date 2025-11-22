const API = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

export async function getStaffOverview() {
  const response = await fetch(`${API}/api/staff-analytics/overview`, {
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error("Failed to fetch staff analytics");
  }

  return response.json();
}
