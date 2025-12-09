import React from "react";
import { NavLink, useLocation } from "react-router-dom";

const ViewEmp = () => {
  const location = useLocation();
  const { emp } = location.state || {};
  return (
    <div className="container-fluid">
  <div className="row justify-content-center mt-4">
    <div className="col-md-8">
      <div className="card shadow-lg border-0">
        <div className="card-header text-white" style={{background:"#637a78ff"}}>
          <h3 className="m-0 text-center">Employee Details</h3>
        </div>

        <div className="card-body p-4">
          <img 
                  src={emp.empImage} 
                  alt="emp" 
                  style={{ width: "150px", height: "150px", borderRadius: "50%", border:"1px solid" }} 
                />
          <div className="row">
            <div className="col-md-6 mb-3">
              <h6 className="text-muted">Name</h6>
              <p className="fw-bold">{emp.empName}</p>
            </div>

            <div className="col-md-6 mb-3">
              <h6 className="text-muted">Employee ID</h6>
              <p className="fw-bold">{emp.empID}</p>
            </div>

            <div className="col-md-6 mb-3">
              <h6 className="text-muted">Email</h6>
              <p className="fw-bold">{emp.empEmail}</p>
            </div>

            <div className="col-md-6 mb-3">
              <h6 className="text-muted">Designation</h6>
              <p className="fw-bold">{emp.empDesignation}</p>
            </div>

            <div className="col-md-6 mb-3">
              <h6 className="text-muted">Education</h6>
              <p className="fw-bold">{emp.empEducation}</p>
            </div>

            <div className="col-md-6 mb-3">
              <h6 className="text-muted">Joining Date</h6>
              <p className="fw-bold">{emp.empDate}</p>
            </div>

            <div className="col-md-6 mb-3">
              <h6 className="text-muted">Address</h6>
              <p className="fw-bold">{emp.empAddress}</p>
            </div>

            <div className="col-md-6 mb-3">
              <h6 className="text-muted">Salary</h6>
              <p className="fw-bold">₹ {emp.empSalary}</p>
            </div>

            <div className="col-md-6 mb-3">
              <h6 className="text-muted">Performance</h6>
              <span className="fw-bold">{emp.empPerformance}</span>
            </div>

            <div className="col-md-6 mb-3">
              <h6 className="text-muted"></h6>
              <NavLink className="btn btn-primary" to={"/"}>BACK</NavLink>
            </div>
          </div>

        </div>
      </div>
    </div>
  </div>
</div>

  );
};

export default ViewEmp;
