import React, {useState, useEffect} from 'react'
import {useParams } from 'react-router-dom'

export default function Employees() {
    let {empNum} = useParams()
    let [employee, setEmployee] = useState([])

    let employees=[
        {
            empNo:101,
            ename:'James',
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

    useEffect(() => {
        setEmployee(employees.filter((emp) => emp.empNo == empNum))
    }, [])

  return (
    <div>
        <h2>Employee Details</h2>
        {
            employee.map((emp) => 
                <div>
                    {emp.ename} <br/>
                    {emp.salary} <br/>
                    {emp.dept}
                </div>
        )
        }
    </div>
  )
}



