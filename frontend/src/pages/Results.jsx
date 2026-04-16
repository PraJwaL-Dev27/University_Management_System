import { useEffect, useState } from "react";
import API from "../services/api";

function Results() {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [results, setResults] = useState([]);

  const [form, setForm] = useState({
    student: "",
    course: "",
    obtainedMarks: "",
    maxMarks: ""
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchStudents();
    fetchCourses();
    fetchResults();
  }, []);

  const fetchStudents = async () => {
    const res = await API.get("/api/students");
    setStudents(res.data);
  };

  const fetchCourses = async () => {
    const res = await API.get("/api/courses");
    setCourses(res.data);
  };

  const fetchResults = async () => {
    const res = await API.get("/api/results");
    setResults(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await API.put(`/api/results/${editId}`, form);
      setEditId(null);
    } else {
      await API.post("/api/results", form);
    }

    setForm({ student: "", course: "", obtainedMarks: "", maxMarks: "" });
    fetchResults();
  };

  const handleDelete = async (id) => {
    await API.delete(`/api/results/${id}`);
    fetchResults();
  };

  const handleEdit = (r) => {
    setForm({
      student: r.student?._id || "",
      course: r.course?._id || "",
      obtainedMarks: r.obtainedMarks,
      maxMarks: r.maxMarks
    });

    setEditId(r._id);
  };

  // 🔥 GROUP RESULTS BY STUDENT
  const grouped = {};

  results.forEach((r) => {
    const id = r.student?._id;
    if (!id) return;

    if (!grouped[id]) {
      grouped[id] = {
        studentName: r.student.name,
        records: []
      };
    }

    grouped[id].records.push(r);
  });

  return (
    <div className="page">

      <h2>Results</h2>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="form-box">

        <select name="student" value={form.student} onChange={handleChange}>
          <option value="">Select Student</option>
          {students.map((s) => (
            <option key={s._id} value={s._id}>{s.name}</option>
          ))}
        </select>

        <select name="course" value={form.course} onChange={handleChange}>
          <option value="">Select Course</option>
          {courses.map((c) => (
            <option key={c._id} value={c._id}>{c.name}</option>
          ))}
        </select>

        <input
          name="obtainedMarks"
          type="number"
          value={form.obtainedMarks}
          onChange={handleChange}
          placeholder="Obtained Marks"
        />

        <input
          name="maxMarks"
          type="number"
          value={form.maxMarks}
          onChange={handleChange}
          placeholder="Max Marks"
        />

        <button className="primary">
          {editId ? "Update" : "Add Result"}
        </button>

      </form>

      {/* 🔥 GROUPED DISPLAY */}
      {Object.keys(grouped).map((id) => {
  const g = grouped[id];

  return (
    <div key={id} className="result-card">

      <h3 className="student-title">👤 {g.studentName}</h3>

      {g.records.map((r) => (
        <div key={r._id} className="result-row">

          <div className="result-left">
            <span className="course-name">
              📘 {r.course?.name || "No Course"}
            </span>
          </div>

          <div className="result-right">
            <span className="marks">
              {r.obtainedMarks} / {r.maxMarks}
            </span>

            <button
              className="edit-btn"
              onClick={() => handleEdit(r)}
            >
              Edit
            </button>

            <button
              className="delete-btn"
              onClick={() => handleDelete(r._id)}
            >
              Delete
            </button>
          </div>

        </div>
      ))}

    </div>
  );
})}

    </div>
  );
}

export default Results;