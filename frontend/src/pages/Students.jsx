import { useEffect, useState } from "react";
import API from "../services/api";

function Students() {
  const [students, setStudents] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: ""
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const res = await API.get("/api/students");
    setStudents(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await API.put(`/api/students/${editId}`, form);
      setEditId(null);
    } else {
      await API.post("/api/students", form);
    }

    setForm({ name: "", email: "" });
    fetchStudents();
  };

  const handleEdit = (s) => {
    setForm({
      name: s.name,
      email: s.email
    });
    setEditId(s._id);
  };

  const handleDelete = async (id) => {
    await API.delete(`/api/students/${id}`);
    fetchStudents();
  };

  return (
    <div className="page">

      <h2>Students</h2>

      <form onSubmit={handleSubmit} className="form-box">

        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
        />

        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
        />

        <button className="primary">
          {editId ? "Update" : "Add"}
        </button>

      </form>

      <div className="students-list">
        {students.map((s) => (
          <div key={s._id} className="student-card">

            <div className="student-info">
              <strong>{s.name}</strong>
              <p>{s.email}</p>
            </div>

            <div className="student-actions">
              <button onClick={() => handleEdit(s)}>Edit</button>
              <button onClick={() => handleDelete(s._id)}>Delete</button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default Students;