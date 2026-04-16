import { useEffect, useState } from "react";
import API from "../services/api";

function Attendance() {
  const [students, setStudents] = useState([]);
  const [records, setRecords] = useState([]);

  const [form, setForm] = useState({
    student: "",
    date: "",
    status: "present"
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchStudents();
    fetchAttendance();
  }, []);

  const fetchStudents = async () => {
    const res = await API.get("/api/students");
    setStudents(res.data);
  };

  const fetchAttendance = async () => {
    const res = await API.get("/api/attendance");
    setRecords(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await API.put(`/api/attendance/${editId}`, form);
      setEditId(null);
    } else {
      await API.post("/api/attendance", form);
    }

    setForm({ student: "", date: "", status: "present" });
    fetchAttendance();
  };

  const handleDelete = async (id) => {
    await API.delete(`/api/attendance/${id}`);
    fetchAttendance();
  };

  const handleEdit = (r) => {
    setForm({
      student: r.student?._id || "",
      date: r.date,
      status: r.status
    });

    setEditId(r._id);
  };

  return (
    <div className="page">

      <h2>Attendance</h2>

      <form onSubmit={handleSubmit} className="form-box">

        <select name="student" value={form.student} onChange={handleChange}>
          <option value="">Select Student</option>
          {students.map((s) => (
            <option key={s._id} value={s._id}>
              {s.name}
            </option>
          ))}
        </select>

        <input
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
        />

        <select name="status" value={form.status} onChange={handleChange}>
          <option value="present">Present</option>
          <option value="absent">Absent</option>
        </select>

        <button className="primary">
          {editId ? "Update" : "Mark Attendance"}
        </button>

      </form>

      <div className="students-list">
        {records.map((r) => (
          <div key={r._id} className="student-card">

            <div className="student-info">
              <strong>{r.student?.name}</strong>
              <p>{r.date}</p>
              <p>{r.status}</p>
            </div>

            <div className="student-actions">
              <button className="edit-btn" onClick={() => handleEdit(r)}>
                Edit
              </button>

              <button className="delete-btn" onClick={() => handleDelete(r._id)}>
                Delete
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default Attendance;