"use client";

import { useEffect, useState } from "react";

export default function ViewPatient({ params }: any) {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/patients/${params.id}`)
      .then((res) => res.json())
      .then((data) => setData(data));
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <div style={{ padding: 40 }}>
      <h1>Patient Details</h1>
      <p><b>Name:</b> {data.name}</p>
      <p><b>Age:</b> {data.age}</p>
      <p><b>Gender:</b> {data.gender}</p>
      <p><b>Disease:</b> {data.disease}</p>
      <p><b>Phone:</b> {data.phone}</p>
      <p><b>Address:</b> {data.adress}</p>
    </div>
  );
}
