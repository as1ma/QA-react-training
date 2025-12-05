// function taxRate(){
//     return 17
// }

function Info(props){

    let tax=0
    if(props.salary>=20000){
        tax=props.salary * 21/100
    }else{
        tax=props.salary * 15/100
    }

    return (
    <div>
        Name:{props.ename}
        <br/>
        Salary:{props.salary}
        <br/>
        Tax: {tax}
    </div>
    )
}

export default Info;