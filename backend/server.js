import express from "express";
import cors from "cors";

import bookRoutes from "./routes/books.js";
import studentRoutes from "./routes/students.js";
import authorRoutes from "./routes/authors.js";
import employeeRoutes from "./routes/employees.js";
import publisherRoutes from "./routes/publishers.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/books", bookRoutes);
app.use("/students", studentRoutes);
app.use("/authors", authorRoutes);
app.use("/employees", employeeRoutes);
app.use("/publishers", publisherRoutes);

app.listen(5001, () => console.log("Backend running on http://localhost:5001"));
