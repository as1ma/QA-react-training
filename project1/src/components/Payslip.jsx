export default function Payslip(props){
    return(
        <>
        <h2> Payslip </h2>
        Name: {props.ename}
        <br/>
        Salary: {props.salary}
        <br/>
        Tax= {props.taxCalculation(props.salary)}
        </>
    )       
}