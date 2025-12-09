import React, { useState, createContext } from 'react'
import Navbar from './component/Navbar'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AddEmp from './component/AddEmp';
import ListEmp from './component/ListEmp';
import ViewEmp from './component/ViewEmp';

const listContext = createContext();
const App = () => {

  const [employeeList, setEmployeeList] = useState([]);
  return (
    <>
    <listContext.Provider value={{ employeeList, setEmployeeList}}>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<ListEmp />}></Route>
          <Route path='/add' element={<AddEmp />}></Route>
          <Route path='/view' element={<ViewEmp />}></Route>
        </Routes>
      </BrowserRouter>
    </listContext.Provider>
    
    </>
  )
}
export {listContext};
export default App
