import { useState, useRef } from "react"

function Fetch1(){
    let [records, setRecords] = useState([])
    let [employees, setEmployees] = useState([])

    const bringthedata = () => {
        let promise = fetch("http://localhost:3000/department")
        promise.then((response)=> response.json().then((data)=>setRecords(data)))
    }

    const getEmployees = (deptID) => {
        let promise = fetch("http://localhost:3000/employees")
        promise.then((response)=> response.json().then((data)=>setEmployees(data.filter((rec) => rec.deptid==deptID))))
    }

    // const processEmployeesResponse=(res)=>{
    //     res.json().then(processEmployeesData)
    // }

    // const processEmployeesData = (data) => {
    //     let emps = data.filter((rec) => rec.deptid==departmentID)
    //     setEmployees(emps)
    // }
    const deptRef = useRef(null)
    const locationRef = useRef(null)

    const newDepartment=()=>{
        let record = {
            deptName: deptRef.current.value,
            locationName: locationRef.current.value
        }

        let promise1 = fetch("http://localhost:3000/department",{
                method:"POST",
                headers: {"Content-Type": "application/json"},
                body:JSON.stringify(record)

            })
            promise1.then(bringthedata)
    }

    return(
        <>
        <h2> Fetch 1 - Code </h2>
        <br/>
        Department:<input ref={deptRef}/><br/>
        Location:<input ref={locationRef}/><br/>
        <input type="Button" value="New Department" onClick={newDepartment}/>
        <input type="Button" value="getData" onClick={bringthedata} />
        <table border='2'>
        {
            records.map((rec)=> 
            <tr>
                <td> {rec.deptname}</td>
                <td> {rec.location}</td>
                <td> <input type="button" value="Employees" onClick={()=>{getEmployees(rec.id)}} /> </td>
            </tr>
            )
        }
        </table>

        <h2>List of Employees</h2>
        {
            employees.map((emp) => 
            <tr>
                <td> {emp.deptid}</td>
                <td> {emp.empno}</td>
                <td> {emp.name}</td>
                <td> {emp.salary}</td>
            </tr> )
        }
        </>
    )
}

export default Fetch1

