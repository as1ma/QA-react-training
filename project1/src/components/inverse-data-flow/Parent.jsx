import {useRef} from "react"
import Child from "./Child"

function Parent(){
    // const [message,setMessage] = useState("")
    let textRef=useRef()

    function handleMessageFromChild(text){
        // setMessage(x)
        textRef.current.value=text
    }

    return(
        <div>
            <input placeholder="Parent" ref={textRef}/>
            <Child handler={handleMessageFromChild} />
            {/* <p>Message From Child: {textRef.current.value}</p> */}
        </div>
    )
}

export default Parent
