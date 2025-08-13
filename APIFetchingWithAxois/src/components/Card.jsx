import React from 'react'


function Card(props) {
    return (
            <div id='card' className='bg-amber-200'>
                <img src={props.picture} alt="" />
                <h1 className='text-2xl font-thin p-0'>{props.author}</h1>


            </div>
       
    );
}

export default Card