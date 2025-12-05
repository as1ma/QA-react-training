
function Employees(props){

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
            props.map((emp)=> 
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