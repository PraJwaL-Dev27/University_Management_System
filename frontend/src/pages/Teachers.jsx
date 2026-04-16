import { useEffect, useState } from "react";
import API from "../services/api";

function Teachers() {
  const [teachers, setTeachers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "" });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchTeachers();
  }, []);

  const fetchTeachers = async () => {
    try {
      const res = await API.get("/api/teachers");
      setTeachers(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await API.put(`/api/teachers/${editId}`, form);
        setEditId(null);
      } else {
        await API.post("/api/teachers", form);
      }

      setForm({ name: "", email: "" });
      fetchTeachers();

    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/api/teachers/${id}`);
      fetchTeachers();
    } catch (err) {
      console.log(err);
    }
  };

  const handleEdit = (t) => {
    setForm({ name: t.name, email: t.email });
    setEditId(t._id);
  };

  return (
    <div className="page">

      <h2>Teachers</h2>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="form-box">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Teacher Name"
        />

        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Teacher Email"
        />

        <button className="primary">
          {editId ? "Update" : "Add"}
        </button>
      </form>

      {/* LIST */}
      <div className="students-list">
        {teachers.map((t) => (
          <div key={t._id} className="student-card">

            <div className="student-info">
              <strong>{t.name}</strong>
              <p>{t.email}</p>
            </div>

            <div className="student-actions">
              <button className="edit-btn" onClick={() => handleEdit(t)}>
                Edit
              </button>

              <button className="delete-btn" onClick={() => handleDelete(t._id)}>
                Delete
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default Teachers;