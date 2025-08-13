import React from 'react';
import {useGSAP} from '@gsap/react';
import gsap from 'gsap';


 export function GSAPTO() {
    // // todo implemented the gsap.to() method
    useGSAP(() =>{
      gsap.to('#h1', {
            x:500,
            repeat:-1,
            yoyo:   true,
            duration:1,
            delay:0.5,
            rotation:90
        
      })
    },[])

    return (
        <>
        <h1 className='text-red-500 bg-amber-300 h-16   w-1/6 rounded-3xl ' id='h1'>hello</h1>
            
        </>
    )

}
