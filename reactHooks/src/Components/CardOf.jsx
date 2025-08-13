import { useState } from "react"
import React from "react"


export default function CardOf(){
    const [color,setColor] = useState("Black")
    const [brand,setBrand] = useState("Ford")
    const [year,setyear] = useState("1964")


    return(
    <>
        <section>
           <h2>My Car Details </h2>
            <p>{color}</p>
            <p>{brand}</p>
            <p>{year}</p>
        </section>
    
    </>

    )   

}