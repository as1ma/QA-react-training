
function Employees(){

    let employees=[
        {ename:'James',
        salary:2000,
        dept:'IT'
        },
        {ename:'Anna',
        salary:12000,
        dept:'HR'
        },
        {ename:'Robert',
        salary:31000,
        dept:'Finance'
        }
    ]

    return(
        <>
        <h2> Employee List </h2>
        <table border='1'>
            <tr>
                <td> name </td>
                <td> salary </td>
                <td> Department </td>
            </tr>
       
        {
            employees.map((emp)=> 
            <tr>
                <td> {emp.ename} </td>
                <td> {emp.salary} </td>
                <td> {emp.dept} </td>
            </tr>
            )
        }
         </table>
        </>
    )
}

export default Employees;