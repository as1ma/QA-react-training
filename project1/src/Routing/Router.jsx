import React from "react"
import {BrowserRouter, Routes, Route } from "react-router-dom"
import AboutUs from "./AboutUs"
import Services from "./services"
import Header from "./Header"
import Footer from "./Footer"
import NotFound from "./NotFound"
import Addition from "./Addition"
import Employees from "./Employees"
// import EmployeesList from "./EmployeesList"
import Menu from "./Menu"
import Home from "./HomePage"

function Routing(){
    return(
        <div>
            <Header />
            <BrowserRouter>
                <Menu/>
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/aboutus" element={<AboutUs/>} />
                    <Route path="/services" element={<Services/>} />
                    <Route path="/add/:num1/:num2" element={<Addition/>} />
                    <Route path="employees/:empNum" element={<Employees />} />
                    {/* <Route path="/employees" element={<EmployeesList/>} /> */}
                    <Route path="*" element={<NotFound/>} />
                </Routes>
            </BrowserRouter>
            <Footer />
        </div>
    )
}

export default Routing