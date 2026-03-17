import { useEffect, useState } from "react";

const Students = () => {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  // Fetch students from backend
  useEffect(() => {
    fetch("http://localhost:5000/students")
      .then(res => res.json())
      .then(data => setStudents(data))
      .catch(err => console.error(err));
  }, []);

  // Add a new student
  const addStudent = async (e) => {
    e.preventDefault();
    if (!name || !age) return;

    await fetch("http://localhost:5000/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, age })
    });

    // Refresh list after adding
    const res = await fetch("http://localhost:5000/students");
    setStudents(await res.json());

    // Clear input fields
    setName("");
    setAge("");
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Students</h1>

      <form onSubmit={addStudent} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
          style={{ marginRight: "10px", padding: "5px" }}
        />
        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={e => setAge(e.target.value)}
          style={{ marginRight: "10px", padding: "5px" }}
        />
        <button type="submit" style={{ padding: "5px 10px" }}>Add Student</button>
      </form>

      <ul>
        {students.map(s => (
          <li key={s.id}>{s.name} - {s.age}</li>
        ))}
      </ul>
    </div>
  );
};

export default Students;
