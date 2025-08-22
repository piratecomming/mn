import React from "react";
import BookList from "./components/BookList";
import AddBookForm from "./components/AddBookForm";
import StudentList from "./components/StudentList";
import AddStudentForm from "./components/AddStudentForm";
import AuthorList from "./components/AuthorList";
import AddAuthorForm from "./components/AddAuthorForm";
import EmployeeList from "./components/EmployeeList";
import AddEmployeeForm from "./components/AddEmployeeForm";
import PublisherList from "./components/PublisherList";
import AddPublisherForm from "./components/AddPublisherForm";

export default function App() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-4xl font-bold text-center mb-8">
        📚 Library Management Portal
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Books */}
        <div className="bg-white p-6 shadow-xl rounded-2xl">
          <h2 className="text-2xl font-semibold mb-4">Books</h2>
          <AddBookForm />
          <BookList />
        </div>

        {/* Students */}
        <div className="bg-white p-6 shadow-xl rounded-2xl">
          <h2 className="text-2xl font-semibold mb-4">Students</h2>
          <AddStudentForm />
          <StudentList />
        </div>

        {/* Authors */}
        <div className="bg-white p-6 shadow-xl rounded-2xl">
          <h2 className="text-2xl font-semibold mb-4">Authors</h2>
          <AddAuthorForm />
          <AuthorList />
        </div>

        {/* Employees */}
        <div className="bg-white p-6 shadow-xl rounded-2xl">
          <h2 className="text-2xl font-semibold mb-4">Employees</h2>
          <AddEmployeeForm />
          <EmployeeList />
        </div>

        {/* Publishers */}
        <div className="bg-white p-6 shadow-xl rounded-2xl">
          <h2 className="text-2xl font-semibold mb-4">Publishers</h2>
          <AddPublisherForm />
          <PublisherList />
        </div>
      </div>
    </div>
  );
}
