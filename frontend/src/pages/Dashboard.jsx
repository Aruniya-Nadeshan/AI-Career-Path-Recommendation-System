import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div className="container mt-5">
      <h1 className="mb-4">
        AI Career Path Recommendation System
      </h1>

      <div className="row">

        {/* Profile Card */}
        <div className="col-md-4">
            <div className="card shadow p-3 mb-4">
                <h3>Profile</h3>
                <p>Manage your student profile.</p>
                
                <Link
                to="/profile"
                className="btn btn-info"
                >
                    Open Profile
                </Link>
            </div>
        </div>

        {/* Assessment Card */}
        <div className="col-md-4">
          <div className="card shadow p-3 mb-4">
            <h3>Assessment</h3>
            <p>Complete your skills assessment.</p>

            <Link
              to="/assessment"
              className="btn btn-primary"
            >
              Start Assessment
            </Link>
          </div>
        </div>

        {/* Recommendations Card */}
        <div className="col-md-4">
          <div className="card shadow p-3 mb-4">
            <h3>Recommendations</h3>
            <p>View AI career recommendations.</p>

            <Link
              to="/recommendations"
              className="btn btn-success"
            >
              View Recommendations
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;