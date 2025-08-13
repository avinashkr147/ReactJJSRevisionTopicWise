import React, { useState } from 'react';

function Cup({guest}) {
    

    return (
        <>
           <h1>Tea cup for guest...#{guest}</h1> 
        </>
    )
}

export  default function teaGathering(){
let cups = [];
for (let i = 1; i <= 10; i++) {
    cups.push(  <Cup  key={i} guest={i}/>)
    
}

}
