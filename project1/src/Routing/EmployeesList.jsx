import React from 'react'
import {useState} from "react"
import {Link} from "react-router-dom"

export default function EmployeesList() {
     let employees=[
         {
             empNo:101,
             name:'James',
             salary:2000,
             dept:'IT'
         },
         {
             empNo: 102,
             ename:'Anna',
             salary:12000,
             dept:'HR'
         },
         {   
             empNo: 103,
             ename:'Robert',
             salary:31000,
             dept:'Finance'
         }
     ]
 
     let [employee, setEmployee] = useState(employees)
    //  useEffect(() => {
    //      setEmployee(employees.filter((emp) => emp.empNo === empNum))
    //  }, [])
 
   return (
     <div>
         <h2>Employee Details</h2>
         {
             employees.map((emp) => 
            <div> 
             <Link to="/EmployeeDetails"> {emp.ename} <Link/>   
            </div>

     </div>
   )
}
