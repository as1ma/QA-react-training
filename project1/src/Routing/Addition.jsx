import {useParams} from 'react-router-dom'
import React from 'react'

export default function Addition() {

    let {num1, num2} = useParams()

  return (
    <>
        <h2>Addition</h2>
        {num1} + {num2} = {parseInt(num1)+parseInt(num2)}
    </>
  )
}
