import React from 'react'
import   { } from './src/assets/api/API.js';

export function Card() {
    

    return (
        <div 
        style={
            {backgroundColor:'grey',
                height:'200px',
          
                width:'200px',
                boxShadow: 'rgba(100, 100, 111, 0.2) 0px 7px 29px 0px',
            }
        
            
        }
        >
            <h2>Title</h2>
            <p>Body</p>
            
        </div>
    )
}
