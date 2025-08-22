import { useEffect, useState } from "react";
import React from "react";


export default function StudentList() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5001/students")
      .then(res => res.json())
      .then(data => setStudents(data));
  }, []);

  return (
    <ul className="mt-4">
      {students.map(s => (
        <li key={s.student_id} className="p-2 border-b">{s.name} ({s.email})</li>
      ))}
    </ul>
  );
}
