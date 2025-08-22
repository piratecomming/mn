import React, { useState } from "react";

export default function AddBookForm() {
  const [name, setName] = useState("");
  const [page_count, setPageCount] = useState("");
  const [isbn, setIsbn] = useState("");
  const [publisher_id, setPublisherId] = useState("");

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await fetch("http://localhost:5001/books", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, page_count: parseInt(page_count), isbn, publisher_id: parseInt(publisher_id) }),
      });
      setName(""); setPageCount(""); setIsbn(""); setPublisherId("");
      alert("Book added!");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="Page Count" value={page_count} onChange={e => setPageCount(e.target.value)} />
      <input placeholder="ISBN" value={isbn} onChange={e => setIsbn(e.target.value)} />
      <input placeholder="Publisher ID" value={publisher_id} onChange={e => setPublisherId(e.target.value)} />
      <button type="submit">Add Book</button>
    </form>
  );
}
