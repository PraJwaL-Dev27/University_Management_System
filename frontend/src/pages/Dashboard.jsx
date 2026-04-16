import { useNavigate } from "react-router-dom";

function Dashboard() {
    const name = localStorage.getItem("name");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="dashboard-wrapper">

      <div className="navbar">
        <div className="welcome-text">
  <span className="wave">👋</span>
  <h2>
    Welcome, <span className="username">{name || "User"}</span>
  </h2>
</div>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="dashboard-container">
        <div className="cards">

          <div className="card" onClick={() => navigate("/students")}>
            <h3>Students</h3>
          </div>

          <div className="card" onClick={() => navigate("/teachers")}>
            <h3>Teachers</h3>
          </div>

          <div className="card" onClick={() => navigate("/courses")}>
            <h3>Courses</h3>
          </div>

          <div className="card" onClick={() => navigate("/attendance")}>
            <h3>Attendance</h3>
          </div>

          <div className="card" onClick={() => navigate("/results")}>
            <h3>Results</h3>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Dashboard;