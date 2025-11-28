import React, { useState } from "react";

const App = () => {
  const initialData = [
    { name: "Aarav", subject: "Math", marks: 88 },
    { name: "Diya", subject: "Science", marks: 92 },
    { name: "Rohan", subject: "English", marks: 76 },
    { name: "Meera", subject: "Math", marks: 95 },
    { name: "Karan", subject: "Science", marks: 67 },
    { name: "Sara", subject: "English", marks: 80 },
  ];

  const [data, setData] = useState(initialData);
  const [sortColumn, setSortColumn] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("");
  const [minMarks, setMinMarks] = useState("");
  const [maxMarks, setMaxMarks] = useState("");

  // Sorting by selected column
  const sortByColumn = (column) => {
    const sorted = [...data].sort((a, b) =>
      a[column] > b[column] ? 1 : -1
    );
    setData(sorted);
    setSortColumn(column);
  };

  // Filtering logic
  const filteredData = data.filter((item) => {
    return (
      (subjectFilter ? item.subject === subjectFilter : true) &&
      (minMarks ? item.marks >= Number(minMarks) : true) &&
      (maxMarks ? item.marks <= Number(maxMarks) : true)
    );
  });

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Student Marks Table</h2>

      {/* Filters Section */}
      <div style={{ marginBottom: "20px" }}>
        <label>Subject: </label>
        <select
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
        >
          <option value="">All</option>
          <option value="Math">Math</option>
          <option value="Science">Science</option>
          <option value="English">English</option>
        </select>

        <br /><br />

        <label>Min Marks: </label>
        <input
          type="number"
          value={minMarks}
          onChange={(e) => setMinMarks(e.target.value)}
        />

        <label style={{ marginLeft: "10px" }}>Max Marks: </label>
        <input
          type="number"
          value={maxMarks}
          onChange={(e) => setMaxMarks(e.target.value)}
        />
      </div>

      {/* Table Section */}
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th onClick={() => sortByColumn("name")}>
              Name {sortColumn === "name" && "↑"}
            </th>
            <th onClick={() => sortByColumn("subject")}>
              Subject {sortColumn === "subject" && "↑"}
            </th>
            <th onClick={() => sortByColumn("marks")}>
              Marks {sortColumn === "marks" && "↑"}
            </th>
          </tr>
        </thead>

        <tbody>
          {filteredData.length > 0 ? (
            filteredData.map((student, index) => (
              <tr key={index}>
                <td>{student.name}</td>
                <td>{student.subject}</td>
                <td>{student.marks}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3">No data found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default App;
