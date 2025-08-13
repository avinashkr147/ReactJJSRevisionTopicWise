import React from 'react';
import { useState } from 'react';

export const Counter = () => {
    
    const [value, setValue] = useState(0);

    const increased = () => {
        if (value < 10) {
            setValue(value + 1);
        }
        else {
            alert('Reached....')
        }
    }
    const decreased = () => {
        if (value > 0) {

            setValue(value - 1);
        }
    }

    return (
        <div className='p-14'>
            <h2 className='text-yellow-300s'>Value : {value}</h2>
            <div className='flex gap-3 mt-5'>
                <button className='bg-emerald-500 rounded-2xl p-4 text-2xl cursor-pointer border-0 '
                    onClick={increased}
                >increase</button>
                <button className='bg-emerald-500 rounded-2xl p-4 text-2xl cursor-pointer border-0 '
                    onClick={decreased}
                //  disabled ={ value === 0}
                >decrease</button>

            </div>
        </div>
    )
}


