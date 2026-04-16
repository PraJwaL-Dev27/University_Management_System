import { useEffect, useState } from "react";
import API from "../services/api";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [teachers, setTeachers] = useState([]);

  const [form, setForm] = useState({
    name: "",
    code: "",
    teacher: ""
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchCourses();
    fetchTeachers();
  }, []);

  const fetchCourses = async () => {
    const res = await API.get("/api/courses");
    setCourses(res.data);
  };

  const fetchTeachers = async () => {
    const res = await API.get("/api/teachers");
    setTeachers(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await API.put(`/api/courses/${editId}`, form);
      setEditId(null);
    } else {
      await API.post("/api/courses", form);
    }

    setForm({ name: "", code: "", teacher: "" });
    fetchCourses();
  };

  const handleDelete = async (id) => {
    await API.delete(`/api/courses/${id}`);
    fetchCourses();
  };

  const handleEdit = (c) => {
    setForm({
      name: c.name,
      code: c.code,
      teacher: c.teacher?._id || ""
    });

    setEditId(c._id);
  };

  return (
    <div className="page">

      <h2>Courses</h2>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="form-box">

        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Course Name"
        />

        <input
          name="code"
          value={form.code}
          onChange={handleChange}
          placeholder="Course Code"
        />

        {/* 🔥 Teacher Dropdown */}
        <select name="teacher" value={form.teacher} onChange={handleChange}>
          <option value="">Select Teacher</option>
          {teachers.map((t) => (
            <option key={t._id} value={t._id}>
              {t.name}
            </option>
          ))}
        </select>

        <button className="primary">
          {editId ? "Update" : "Add"}
        </button>

      </form>

      {/* LIST */}
      <div className="students-list">
        {courses.map((c) => (
          <div key={c._id} className="student-card">

            <div className="student-info">
              <strong>{c.name}</strong>
              <p>{c.code}</p>
              <p>👨‍🏫 {c.teacher?.name || "No Teacher"}</p>
            </div>

            <div className="student-actions">
              <button className="edit-btn" onClick={() => handleEdit(c)}>
                Edit
              </button>

              <button className="delete-btn" onClick={() => handleDelete(c._id)}>
                Delete
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default Courses;