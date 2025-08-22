import React, { useEffect, useState } from "react";

export default function AuthorList() {
  const [authors, setAuthors] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5001/authors")
      .then(res => res.json())
      .then(data => setAuthors(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Authors</h2>
      <ul>
        {authors.map(author => (
          <li key={author.author_id}>
            {author.name} ({author.email})
          </li>
        ))}
      </ul>
    </div>
  );
}
