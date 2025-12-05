import { useState }  from "react"


let Event1=()=>{

    let [data,setData] = useState(0)

    // let counter=0
    let EventHandler = ()=> setData(data + 1)
    //     counter++
    //     console.log("Button clicked "+ counter + " times")
    // }

    return(
        <>
        counter=<b>{data}</b>
        <br/>
        <input type="button" value="Click" onClick={EventHandler}></input>
        </>
    )
}

export default Event1;