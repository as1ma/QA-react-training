// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import First from './First.jsx'
// import Second from './Second.jsx'
// import Info from './components/Info'
// import Employees from './components/Employees2.jsx'
// // import Payslip from './components/Payslip.jsx'
// import Event1 from "./components/useState/Event1"
// import UseState1 from "./components/useState/UseState1"
// import Event2 from "./components/useState/Event2.jsx"
// import Task1 from "./components/useState/Task1.jsx"
// import UseEffect1 from "./components/useEffect/UseEffect1"
// import Fetch1 from "./components/useState/Fetch1"
// import Parent from "./components/inverse-data-flow/Parent"
import React from "react"
import Routing from "./Routing/Router"


// function calculateTax(salary){
//   let tax = salary * 21/100
//   return tax
// }

function App() {

    // let employees=[
    //     {ename:'James',
    //     salary:2000,
    //     dept:'IT'
    //     },
    //     {ename:'Anna',
    //     salary:12000,
    //     dept:'HR'
    //     },
    //     {ename:'Robert',
    //     salary:31000,
    //     dept:'Finance'
    //     }
    // ]

  return (
    <div>
      {/* <h1> Hello World </h1>
      <b>123</b>
      <First />
      <Second />
      <h3> Employee Information </h3>
      <Info ename="Mary" salary="50000" />
      <Info ename="John" salary="15000" />
      <Employees employees={employees} /> */}
      {/* <Payslip 
      ename="James"
      salary={2000}
      taxCalculation={calculateTax}
      /> */}
      {/* <Event1/> */}
      {/* <UseState1/> */}
      {/* <Event2/> */}
      {/* <Task1/>  */}
      {/* <Fetch1/> */}
      {/* <UseEffect1 /> */}
      {/* <Parent/> */}
      <Routing />
    </div>
    
  ) 
}

export default App
