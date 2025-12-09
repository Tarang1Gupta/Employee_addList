import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { listContext } from "../App";

const ListEmp = () => {

  const {employeeList, setEmployeeList} = useContext(listContext);

  const handleDelete = (index)=>{
    const updateData = employeeList.filter((_,i)=>i != index);
    setEmployeeList(updateData);
  }
  return (
    <div className="container-fluid">
      <div className="row mt-4">
        <div className="col-12 px-4">
          <div className="card">
            <div className="card-header d-flex justify-content-between">
              <h4 className="m-0">EMPLOYEE LIST</h4>
              <NavLink to="/add" className="btn btn-primary">CREATE NEW</NavLink>
            </div>
            <div className="card-body">
              <table className="table table-striped text-center">
                <thead>
                  <tr>
                    <th scope="col">Sr. No.</th>
                    <th scope="col">Name</th>
                    <th scope="col">ID</th>
                    <th scope="col">Photo</th>
                    <th scope="col">Email</th>
                    <th scope="col">Address</th>
                    <th scope="col">Designation</th>
                    <th scope="col">Salary</th>
                    <th scope="col">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    employeeList.map((data, index)=>(
                      <tr key={index}>
                        <td>{index+1}</td>
                        <td>{data.empName}</td>
                        <td>{data.empID}</td>
                        <td>
                          <img 
                            src={data.empImage} 
                            alt="emp" 
                            style={{ width: "50px", height: "50px", borderRadius: "50%" }} 
                          />
                        </td>
                        <td>{data.empEmail}</td>
                        <td>{data.empAddress}</td>
                        <td>{data.empDesignation}</td>
                        <td>{data.empSalary}</td>
                        <td>
                          <NavLink style={{color:"#000",padding:"8px"}} to={"/view"} state={{emp:data}}><i className="fa-solid fa-eye"></i></NavLink>
                          <NavLink style={{color:"#133ea3ff",padding:"8px"}} to={"/add"} state={{editEmpData:data}}><i className="fa-solid fa-pen-to-square"></i></NavLink>
                          
                          <button type="submit" style={{border:"none",color:"red",background:"none"}} onClick={()=>handleDelete(index)}><i className="fa-solid fa-trash"></i></button>
                        </td>
                      </tr>
                    ))
                  }
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListEmp;
