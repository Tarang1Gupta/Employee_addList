import React, { useState, useContext, useEffect } from "react";
import { listContext } from "../App";
import { useLocation } from "react-router-dom";

const AddEmp = () => {

  const {employeeList, setEmployeeList} = useContext(listContext)

  const location = useLocation();
  const { editEmpData } = location.state || {};

  const [isUpdated, setIsUpdated] = useState(false);

  const [formValue, setFormValue] = useState({
    empName:"",
    empID:"",
    empDesignation:"",
    empEmail:"",
    empEducation:"",
    empAddress:"",
    empDate:"",
    empSalary:"",
    empPerformance:"excellent",
    empImage: ""
  });

  const generatedEmpID = (count) => {
    const numStr = String(count).padStart(4, "0");
    return `E${numStr}`;
  }

  const handleChange = (e) => {
    const {name, value} = e.target;
    setFormValue((prev)=>({
      ...prev,
      [name]:value
    }))
  }

  const handleImage = (e) => {
    const file = e.target.files[0];
    if(!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setFormValue((prev)=>({
        ...prev, 
        empImage:reader.result,
      }))
    };
    reader.readAsDataURL(file)
  }

  //For Edit Data
  useEffect(()=>{
    
    if(editEmpData){
      setIsUpdated(true);
      setFormValue(editEmpData)
    } else{
      const nextID = generatedEmpID(employeeList.length +1 );
      setFormValue((prev)=> ({
        ...prev,
        empID:nextID
      }))
    }
    
  }, [editEmpData, employeeList])

  const handleSubmit = (e) => {
    e.preventDefault();
    if(editEmpData) {
      const updated = employeeList.map((el)=>
        el.empID === formValue.empID ? formValue : el
      )

      console.log(updated)
      setEmployeeList(updated);
      setIsUpdated(false);
    } else {
      setEmployeeList([...employeeList,formValue]);
    }
    const nextID = generatedEmpID(employeeList.length +1 );
    
    setFormValue({
      empName:"",
    empID:nextID,
    empDesignation:"",
    empEmail:"",
    empEducation:"",
    empAddress:"",
    empDate:"",
    empSalary:"",
    empPerformance:"excellent",
    empImage: ""
    })
  }


  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header ">
              <h4 className="m-0">
                {
                  isUpdated == true ? "UPDATE EMPLOYEE DATA" : "ADD EMPLOYEE"
                }
                </h4>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="row p-1">
                  <div className="group col-3">
                    <label htmlFor="inputName">Name</label>
                    <input
                      type="text"
                      placeholder="Employee Name"
                      className="form-control"
                      name="empName"
                      value={formValue.empName}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="group col-3">
                    <label htmlFor="inputName">Employee ID</label>
                    <input
                      type="text"
                      placeholder="Employee ID"
                      className="form-control"
                      name="empID"
                      value={formValue.empID}
                      onChange={handleChange}
                      readOnly={isUpdated == true ? true : false}
                    />
                  </div>
                  <div className="group col-3">
                    <label htmlFor="inputName">Designation</label>
                    <input
                      type="text"
                      placeholder="Designation"
                      className="form-control"
                      name="empDesignation"
                      value={formValue.empDesignation}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="group col-3">
                    <label htmlFor="inputName">Email</label>
                    <input
                      type="email"
                      placeholder="Email"
                      className="form-control"
                      name="empEmail"
                      value={formValue.empEmail}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div className="row p-1">
                  <div className="group col-3">
                    <label htmlFor="inputImage">Employee Photo</label>
                    <input
                      type="file"
                      className="form-control"
                      accept="image/*"
                      onChange={handleImage}
                    />
                    {formValue.empImage && (
                        <div className="col-3 mt-2">
                          <img 
                            src={formValue.empImage} 
                            alt="preview" 
                            className="img-thumbnail" 
                            style={{ width: "120px", height: "120px", objectFit: "cover" }} 
                          />
                        </div>
                      )}
                  </div>
                  <div className="group col-3">
                    <label htmlFor="inputName">Education</label>
                    <input
                      type="text"
                      placeholder="Education"
                      className="form-control"
                      name="empEducation"
                      value={formValue.empEducation}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="group col-3">
                    <label htmlFor="inputName">Address</label>
                    <input
                      type="text"
                      placeholder="Address"
                      className="form-control"
                      name="empAddress"
                      value={formValue.empAddress}
                      onChange={handleChange}
                    />
                  </div>
                  
                </div>
                <div className="row p-1">
                  <div className="group col-3">
                    <label htmlFor="inputName">Joining Date</label>
                    <input
                      type="date"
                      placeholder="Joining Date"
                      className="form-control"
                      name="empDate"
                      value={formValue.empDate}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="group col-3">
                    <label htmlFor="inputName">Salary</label>
                    <input
                      type="text"
                      placeholder="Salary"
                      className="form-control"
                      name="empSalary"
                      value={formValue.empSalary}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="group col-3">
                    <label htmlFor="inputName">Performance</label>
                    <select name="empPerformance" id="" className="form-control" value={formValue.empPerformance} onChange={handleChange}>
                      <option value="excellent" >Excellent</option>
                      <option value="average">Average</option>
                      <option value="normal">Normal</option>
                    </select>
                  </div>
                  
                </div>
                {
                  isUpdated == true ?
                  <button type="submit" className="btn btn-primary m-3">
                    Update
                  </button>
                  :
                  <button type="submit" className="btn btn-primary m-3">
                    Add
                  </button>
                }
                
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddEmp;
