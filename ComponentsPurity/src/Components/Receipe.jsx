import React from 'react'
import App from '../App.jsx'

export function Receipe(props) {
    
    return (
        <ol>
            <li>Boil  {props.drinkers} cups of water.</li>
            <li>Add  {props.drinkers} spoons of tea and {props.drinkers + 1}  spoons of spice.</li>
            <li>Add {props.drinkers * 3}  cups of milk to boil and sugar to taste.</li>
                       <h2>~ {props.makeBy} </h2>
          
            
        </ol>
    )
}
