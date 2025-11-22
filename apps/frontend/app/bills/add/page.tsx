"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddBillPage() {
  const router = useRouter();

  const [patientName, setPatientName] = useState("");
  const [items, setItems] = useState([
    { desc: "", qty: 1, price: 0 },
  ]);

  const [error, setError] = useState("");

  // Add new item row
  const addItemRow = () => {
    setItems([...items, { desc: "", qty: 1, price: 0 }]);
  };

  // Submit bill
  const handleSubmit = async (e: any) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/bills", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ patientName, items }),
      });

      if (!res.ok) {
        setError("All fields required");
        return;
      }

      alert("Bill created!");
      router.push("/bills"); // redirect back to bills list
    } catch (err) {
      console.error(err);
      setError("Something went wrong");
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h1 style={{ fontSize: 28 }}>Create New Bill</h1>

      <form
        onSubmit={handleSubmit}
        style={{
          background: "white",
          padding: 20,
          borderRadius: 10,
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          width: 400,
        }}
      >
        {error && <p style={{ color: "red" }}>{error}</p>}

        <label>Patient Name</label>
        <input
          type="text"
          value={patientName}
          onChange={(e) => setPatientName(e.target.value)}
          style={{ width: "100%", marginBottom: 10, padding: 8 }}
        />

        <h3>Bill Items</h3>

        {items.map((item, index) => (
          <div key={index} style={{ marginBottom: 15 }}>
            <input
              type="text"
              placeholder="Description"
              value={item.desc}
              onChange={(e) => {
                const newItems = [...items];
                newItems[index].desc = e.target.value;
                setItems(newItems);
              }}
              style={{
                width: "100%",
                marginBottom: 5,
                padding: 8,
                border: "1px solid #ccc",
                borderRadius: 5,
              }}
            />

            <input
              type="number"
              placeholder="Quantity"
              value={item.qty}
              onChange={(e) => {
                const newItems = [...items];
                newItems[index].qty = Number(e.target.value);
                setItems(newItems);
              }}
              style={{
                width: "100%",
                marginBottom: 5,
                padding: 8,
                border: "1px solid #ccc",
                borderRadius: 5,
              }}
            />

            <input
              type="number"
              placeholder="Price"
              value={item.price}
              onChange={(e) => {
                const newItems = [...items];
                newItems[index].price = Number(e.target.value);
                setItems(newItems);
              }}
              style={{
                width: "100%",
                padding: 8,
                border: "1px solid #ccc",
                borderRadius: 5,
              }}
            />
          </div>
        ))}

        <button
          type="button"
          onClick={addItemRow}
          style={{
            width: "100%",
            padding: 10,
            background: "#777",
            color: "white",
            border: "none",
            borderRadius: 5,
            marginBottom: 10,
          }}
        >
          + Add Item
        </button>

        <button
          type="submit"
          style={{
            width: "100%",
            padding: 10,
            background: "green",
            color: "white",
            border: "none",
            borderRadius: 5,
          }}
        >
          Save Bill
        </button>
      </form>
    </div>
  );
}
