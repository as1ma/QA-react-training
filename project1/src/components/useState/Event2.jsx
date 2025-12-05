// import React, {useState} from "react";

// function Event2() {

//     let[name1, setName1] = useState()
//     const clickEventHandler = () => {
//         alert("Button Clicked by: " + name1)
//     }

//     const OnChangeEventHandler = (e) => {
//         setName1(e.target.value)
        
//     }

//     return(
//         <div>
//             <input type="text" onChange={OnChangeEventHandler}/>
//             <br/>
//             <input type='button' 
//             value="Submit"
//             onClick={clickEventHandler}/>
//         </div>
//     )
// }

// export default Event2;

import { useRef } from "react";

function Event2() {
    
    let refInput1 = useRef(null)
    let refInput2 = useRef(null)
    let refInput3 = useRef(null)

   
    const clickEventhandler=()=>{

        let num1 = refInput1.current.value 
        let num2 = refInput2.current.value 
        let result= parseInt(num1) + parseInt(num2 )
        refInput3.current.value =result
        
    
    }
    return (
    <div>
        <input type="text"  ref={refInput1}/>
        <br/>
        <input type="text"  ref={refInput2}/>
        <br/>
           
        <input 
            type="button" 
            value="Click"
            onClick={ clickEventhandler }/>
              <br/>   
        <input type="text"  ref={refInput3}/>
        
    </div>
  );
}

export default Event2;
