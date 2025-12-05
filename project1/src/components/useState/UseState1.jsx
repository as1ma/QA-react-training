import { useState } from "react";

function useState1() {
    let x=100
    let[numbers,setData]=useState([2,40])

    const doSomething = () => {
        // x++
        // let newArray = [...numbers];
        // newArray.push(x)
        // setData([newArray])
        x++
        let newDataSet = [...numbers, x];
        setData(newDataSet);
    }

    return(
        <>
        <input type="Button" value="Ok" onClick={doSomething}></input>
        <br></br>
        {numbers.map((num) => <div>{num}</div>)}
        </>             
    )
}

export default useState1;