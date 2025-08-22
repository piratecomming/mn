import { useState } from "react";
import React from "react";

export default function AddStudentForm() {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = async e => {
    e.preventDefault();
    await fetch("http://localhost:5001/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, address, email })
    });
    setName(""); setAddress(""); setEmail("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input className="border p-2 flex-1" value={name} onChange={e => setName(e.target.value)} placeholder="Name" />
      <input className="border p-2 flex-1" value={address} onChange={e => setAddress(e.target.value)} placeholder="Address" />
      <input className="border p-2 flex-1" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
      <button className="bg-green-500 text-white px-4 rounded">Add</button>
    </form>
  );
}
