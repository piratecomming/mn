import React, { useEffect, useState } from "react";

export default function PublisherList() {
  const [publishers, setPublishers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5001/publishers")
      .then(res => res.json())
      .then(data => setPublishers(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Publishers</h2>
      <ul>
        {publishers.map(pub => (
          <li key={pub.publisher_id}>
            {pub.name} ({pub.email})
          </li>
        ))}
      </ul>
    </div>
  );
}
