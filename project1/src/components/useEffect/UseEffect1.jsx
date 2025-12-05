import {useEffect, useState} from "react"

export default function UseEffect1(){
    let [counter, setCounter] = useState(1)
    let [counter2, setCounter2] = useState(10)

    function doSomething(){
        console.log("Testing 123")
    }


    // function doSomething2(){
    //     console.log("Testing 123")
    // }


    useEffect(doSomething, [counter2])
    useEffect(doSomething, [])

    return(
        <>
        <h2> Use Effect 1</h2>
        <h2>Counter 1: {counter}</h2>
        <h2>Counter 2: {counter2}</h2>
        <input type="button" value="Counter 1" onClick={()=> setCounter(counter+1)}/>
        <input type="button" value="Counter 2" onClick={()=> setCounter2(counter2+10)}/>
        </>
    )
}
