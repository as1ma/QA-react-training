import {useRef} from "react"

export default function Child({handler}){

    let textRef = useRef(null)

    return(
        <div>
            <input type="text" placeholder="Child" ref={textRef} />
            <br/>
            <button onClick={()=>handler(textRef.current.value)}>Send Message</button>
        </div>
    )
}